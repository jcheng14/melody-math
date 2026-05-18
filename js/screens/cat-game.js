import { el, clearElement } from '../utils/dom.js';
import { GameState } from '../state.js';
import { navigate } from '../app.js';
import { generateProblem } from '../math/generator.js';
import { checkFractionAnswer } from '../math/validator.js';
import { formatMixed } from '../utils/math-utils.js';
import { createCatAvatar, updateCatAvatar, setCatSize, showCatBubble } from '../components/cat-avatar.js';
import { createFoodVisual } from '../components/food-visual.js';
import { createStatsBar, refreshStatsBar } from '../components/stats-bar.js';
import { createGoalBar, refreshGoalBar } from '../components/goal-bar.js';
import { toast } from '../components/toast.js';
import { showConfetti, showPointsPopup } from '../components/celebration.js';
import { showSessionComplete } from '../components/scenario-intro.js';

let currentProblem = null;
let catContainer = null;
let healthContainer = null;
let foodArea = null;
let problemContainer = null;
let statsBar = null;
let goalBar = null;
let feedbackLocked = false;
let sessionStartGalleons = 0;

const HAPPY_MESSAGES = ['Purrrr!', 'Yummy!', 'Meow! 😊', 'So tasty!', 'More please!', 'Thank you!'];
const HUNGRY_MESSAGES = ['Meow... 😿', 'I\'m hungry...', 'My tummy hurts...', 'Please be careful...'];
const SICK_MESSAGES = ['I feel sick...', 'Help me...', 'I need proper food...'];

export function renderCatGame() {
  if (GameState.needsNewSession('cat')) {
    GameState.startNewSession('cat');
    sessionStartGalleons = GameState.get('galleons');
  } else if (!GameState.get('session.scene')) {
    GameState.startNewSession('cat');
  }
  if (!sessionStartGalleons) sessionStartGalleons = GameState.get('galleons') - 0;

  if (GameState.shouldShowStory()) {
    setTimeout(() => navigate('story'), 0);
    return el('div', { className: 'screen' });
  }

  const appearance = GameState.getCatAppearance();
  catContainer = createCatAvatar(appearance);
  healthContainer = el('div', { className: 'cat-stats' });
  foodArea = el('div', { id: 'food-area', style: { marginTop: '12px' } });
  problemContainer = el('div', { className: 'problem-card', style: { width: '100%' } });
  statsBar = createStatsBar();
  goalBar = createGoalBar();

  const profile = GameState.getProfileMeta();

  const scene = el('div', { className: 'cat-scene-room' },
    el('div', { className: 'cat-scene-top' }, catContainer),
    foodArea,
  );

  const screen = el('div', { className: 'screen cat-scene' },
    el('div', { className: 'game-layout' },
      el('div', { className: 'header-bar' },
        el('button', {
          className: 'btn btn-ghost',
          onClick: () => navigate('home'),
        }, '← Home'),
        el('span', { style: { fontWeight: '600', fontSize: '0.9rem' } },
          `🐱 ${GameState.get('cat.name')} • ${profile.name}`
        ),
        el('button', {
          className: 'btn btn-ghost',
          style: { fontSize: '0.85rem' },
          onClick: () => navigate('profile-select'),
          title: 'Switch player',
        }, '👥 Switch'),
      ),

      statsBar,
      goalBar,

      scene,
      healthContainer,
      problemContainer,
    ),
  );

  updateHealthStats();
  updateCatSize();
  nextProblem();

  return screen;
}

function updateHealthStats() {
  clearElement(healthContainer);
  const cat = GameState.get('cat');

  healthContainer.append(
    el('div', { className: 'cat-stats-row' },
      el('div', { className: 'cat-stats-mini' },
        createStatBar(`❤️ Health`, cat.health, getHealthColor(cat.health)),
      ),
      el('div', { className: 'cat-stats-mini' },
        createStatBar(`😺 Happiness`, cat.happiness, getHealthColor(cat.happiness)),
      ),
    ),
    el('div', { style: { fontSize: '0.8rem', color: 'var(--soft)', textAlign: 'center', marginTop: '6px' } },
      `${cat.mealsServed} meals served · Level ${GameState.get('difficulty.current')}`
    ),
  );
}

function updateCatSize() {
  setCatSize(catContainer, GameState.getCatSizeScale());
}

function createStatBar(label, value, color) {
  return el('div', {},
    el('div', { className: 'progress-bar-label' },
      el('span', {}, label),
      el('span', {}, `${value}%`),
    ),
    el('div', { className: 'progress-bar' },
      el('div', {
        className: 'progress-bar-fill',
        style: { width: `${value}%`, background: color },
      }),
    ),
  );
}

function getHealthColor(value) {
  if (value > 60) return 'var(--good)';
  if (value > 30) return 'var(--gold)';
  return 'var(--warn)';
}

function nextProblem() {
  feedbackLocked = false;
  const grade = GameState.get('grade');
  const topic = GameState.get('topic');
  const difficulty = GameState.get('difficulty.current');

  currentProblem = generateProblem(topic, grade, difficulty, 'cat');
  updateFoodVisual();
  renderProblem();
}

function updateFoodVisual() {
  clearElement(foodArea);
  foodArea.appendChild(createFoodVisual(currentProblem));
}

function renderProblem() {
  clearElement(problemContainer);

  const answerInput = el('input', {
    className: 'input-field',
    type: 'text',
    placeholder: getPlaceholder(currentProblem),
    style: { maxWidth: '200px', fontSize: '1.2rem', textAlign: 'center' },
    onKeydown: (e) => { if (e.key === 'Enter') submitAnswer(); },
  });

  const submitBtn = el('button', {
    className: 'btn btn-primary btn-large',
    onClick: submitAnswer,
  }, 'Feed Kitty! 🐱');

  const feedbackArea = el('div', { style: { minHeight: '40px', marginTop: '12px' } });

  problemContainer.append(
    el('p', { className: 'problem-context' }, currentProblem.context),
    el('div', { className: 'problem-equation' }, currentProblem.question),
    el('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' } },
      answerInput,
      submitBtn,
    ),
    feedbackArea,
  );

  setTimeout(() => answerInput.focus(), 100);

  function submitAnswer() {
    if (feedbackLocked) return;
    const value = answerInput.value.trim();
    if (!value) {
      answerInput.style.borderColor = 'var(--warn)';
      setTimeout(() => { answerInput.style.borderColor = ''; }, 500);
      return;
    }

    feedbackLocked = true;
    const isCorrect = checkFractionAnswer(value, currentProblem.answer);
    const result = GameState.recordCatAnswer(isCorrect);

    const appearance = GameState.getCatAppearance();
    updateCatAvatar(catContainer, appearance);
    updateCatSize();
    updateHealthStats();
    refreshStatsBar(statsBar);
    refreshGoalBar(goalBar);

    submitBtn.disabled = true;
    answerInput.disabled = true;

    if (isCorrect) {
      showCorrectFeedback(feedbackArea, result.earned);
      showPointsPopup(submitBtn, result.earned);
      showCatBubble(catContainer, HAPPY_MESSAGES[Math.floor(Math.random() * HAPPY_MESSAGES.length)]);
      catContainer.classList.add('anim-bounce');
      setTimeout(() => catContainer.classList.remove('anim-bounce'), 600);

      if (GameState.checkSessionComplete()) {
        setTimeout(() => {
          showConfetti(80, 4000);
          const earnedThisSession = GameState.get('galleons') - sessionStartGalleons;
          // Big completion bonus
          const completionBonus = 50;
          GameState.earnGalleons(completionBonus);
          refreshStatsBar(statsBar);
          showSessionComplete(
            GameState.getCurrentScenario(),
            'cat',
            {
              problemsCorrect: GameState.get('session.problemsCorrect'),
              bestStreak: GameState.get('session.bestStreak'),
              galleonsEarned: earnedThisSession + completionBonus,
            },
            () => {
              // Keep playing — start a fresh scenario
              GameState.startNewSession('cat');
              navigate('cat-game');
            },
            () => navigate('home'),
          );
        }, 1400);
        return;
      }
    } else {
      const correctStr = formatAnswer(currentProblem);
      showWrongFeedback(feedbackArea, correctStr);

      const app = document.getElementById('app');
      app.classList.add('screen-shake');
      setTimeout(() => app.classList.remove('screen-shake'), 500);

      showCatBubble(
        catContainer,
        appearance === 'critical' || appearance === 'sick'
          ? SICK_MESSAGES[Math.floor(Math.random() * SICK_MESSAGES.length)]
          : HUNGRY_MESSAGES[Math.floor(Math.random() * HUNGRY_MESSAGES.length)]
      );
    }

    if (GameState.canRedeem()) {
      setTimeout(() => toast('You can redeem $1!', 'gold', '💵'), 800);
    }

    setTimeout(() => nextProblem(), isCorrect ? 1700 : 2800);
  }
}

function getPlaceholder(problem) {
  if (!problem) return 'e.g. 3/4';
  if (problem.type && problem.type.startsWith('whole')) return 'whole number';
  if (problem.type && problem.type.startsWith('decimal')) return 'e.g. 3.5';
  if (problem.type === 'percentage') return 'whole number';
  return 'e.g. 3/4 or 1 1/2';
}

function formatAnswer(problem) {
  if (!problem) return '?';
  if (problem.type && (problem.type.startsWith('whole') || problem.type === 'percentage')) {
    return String(problem.answer.num);
  }
  if (problem.type && problem.type.startsWith('decimal')) {
    return (problem.answer.num / problem.answer.den).toString();
  }
  return formatMixed(problem.answer.num, problem.answer.den);
}

function showCorrectFeedback(container, earned) {
  clearElement(container);
  container.append(
    el('div', {
      style: { color: 'var(--good)', fontWeight: '600', fontSize: '1.05rem' },
      className: 'anim-bounce',
    }, `✅ Yes! Kitty loves it! +${earned} 🪙`),
  );
}

function showWrongFeedback(container, correctAnswer) {
  clearElement(container);
  container.append(
    el('div', {
      style: { color: 'var(--warn)', fontWeight: '600', fontSize: '1.05rem' },
      className: 'anim-shake',
    }, '❌ Not quite...'),
    el('div', {
      style: { marginTop: '6px', fontSize: '0.95rem', color: 'var(--soft)' },
    }, `Answer was ${correctAnswer}. Kitty didn't get the right food!`),
  );
}
