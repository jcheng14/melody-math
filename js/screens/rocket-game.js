import { el, clearElement } from '../utils/dom.js';
import { GameState } from '../state.js';
import { navigate } from '../app.js';
import { generateProblem } from '../math/generator.js';
import { checkFractionAnswer } from '../math/validator.js';
import { formatMixed } from '../utils/math-utils.js';
import {
  createLaunchpad,
  getLaunchpadRocket,
  getLaunchpadLabels,
  createRocketSVG,
  createExplosionDebris,
  createFlames,
} from '../components/rocket-display.js';
import { createStatsBar, refreshStatsBar } from '../components/stats-bar.js';
import { createGoalBar, refreshGoalBar } from '../components/goal-bar.js';
import { showConfetti, showPointsPopup } from '../components/celebration.js';
import { toast } from '../components/toast.js';
import { showSessionComplete } from '../components/scenario-intro.js';

const COMPONENT_NAMES = {
  fuel: 'Fuel System',
  electricity: 'Power Supply',
  cables: 'Wiring',
  payload: 'Payload',
};

const COMPONENT_ORDER = ['fuel', 'electricity', 'cables', 'payload'];

let launchpadEl = null;
let labelsEl = null;
let rocketWrap = null;
let componentListEl = null;
let answerCardEl = null;
let launchArea = null;
let statsBar = null;
let goalBar = null;
let currentComponent = null;
let currentProblem = null;
let feedbackLocked = false;
let problems = {};
let sessionStartGalleons = 0;

export function renderRocketGame() {
  if (GameState.needsNewSession('rocket')) {
    GameState.startNewSession('rocket');
    sessionStartGalleons = GameState.get('galleons');
  } else if (!GameState.get('session.scene')) {
    GameState.startNewSession('rocket');
  }
  if (!sessionStartGalleons) sessionStartGalleons = GameState.get('galleons') - 0;

  if (GameState.shouldShowStory()) {
    setTimeout(() => navigate('story'), 0);
    return el('div', { className: 'screen' });
  }

  problems = {};
  currentComponent = null;
  feedbackLocked = false;

  GameState.set('rocket.components', {
    fuel: { status: 'pending' },
    electricity: { status: 'pending' },
    cables: { status: 'pending' },
    payload: { status: 'pending' },
  });

  launchpadEl = createLaunchpad(GameState.get('rocket.components'));
  labelsEl = getLaunchpadLabels(launchpadEl);
  rocketWrap = getLaunchpadRocket(launchpadEl);
  componentListEl = el('div', { className: 'component-list' });
  answerCardEl = el('div', { className: 'problem-card', style: { width: '100%', display: 'none' } });
  launchArea = el('div', { className: 'text-center', style: { display: 'none' } });
  statsBar = createStatsBar();
  goalBar = createGoalBar();

  const profile = GameState.getProfileMeta();
  const needsRepair = GameState.get('rocket.needsRepair');

  const screen = el('div', { className: 'screen rocket-scene' },
    el('div', { className: 'game-layout' },
      el('div', { className: 'header-bar' },
        el('button', {
          className: 'btn btn-ghost',
          onClick: () => navigate('home'),
        }, '← Home'),
        el('span', { style: { fontWeight: '600', fontSize: '0.9rem' } },
          `🚀 Mission #${GameState.get('rocket.missionNumber')} • ${profile.name}`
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

      needsRepair ? el('div', {
        style: {
          background: 'var(--warn-soft)',
          border: '1px solid var(--warn)',
          borderRadius: 'var(--radius)',
          padding: '10px 14px',
          fontSize: '0.9rem',
          color: '#8c4530',
          textAlign: 'center',
        },
      }, '🔧 Rocket needs repair after last failure. Solve carefully — engineers are watching!') : null,

      el('div', { className: 'launchpad-row' },
        el('div', { className: 'launchpad-col-main' }, launchpadEl),
        el('div', { className: 'launchpad-col-side' }, componentListEl),
      ),

      answerCardEl,
      launchArea,
    ),
  );

  updateComponentList();
  selectNextPendingComponent();

  return screen;
}

function refreshRocketSVG() {
  if (!rocketWrap) return;
  clearElement(rocketWrap);
  rocketWrap.appendChild(createRocketSVG(GameState.get('rocket.components')));
}

function updateComponentList() {
  clearElement(componentListEl);
  const components = GameState.get('rocket.components');

  COMPONENT_ORDER.forEach(name => {
    const status = components[name].status;
    let itemClass = 'component-item';
    if (name === currentComponent) itemClass += ' component-item-active';
    if (status === 'correct') itemClass += ' component-item-correct';
    if (status === 'failed') itemClass += ' component-item-failed';

    const statusEl = el('div', { className: 'component-status' });
    if (status === 'correct') { statusEl.classList.add('component-status-correct'); statusEl.textContent = '✓'; }
    else if (status === 'failed') { statusEl.classList.add('component-status-failed'); statusEl.textContent = '✗'; }

    componentListEl.appendChild(
      el('div', {
        className: itemClass,
        onClick: () => {
          if (status === 'pending' && !feedbackLocked) selectComponent(name);
        },
      },
        statusEl,
        el('span', {}, COMPONENT_NAMES[name]),
      ),
    );
  });
}

function selectNextPendingComponent() {
  const components = GameState.get('rocket.components');
  const next = COMPONENT_ORDER.find(name => components[name].status === 'pending');
  if (next) selectComponent(next);
  else showLaunchButton();
}

function selectComponent(name) {
  currentComponent = name;
  feedbackLocked = false;
  updateComponentList();
  refreshRocketSVG();

  const grade = GameState.get('grade');
  const topic = GameState.get('topic');
  const difficulty = GameState.get('difficulty.current');

  currentProblem = generateProblem(topic, grade, difficulty, 'rocket');
  problems[name] = currentProblem;

  renderLaunchpadLabels();
  renderAnswerCard();
}

function renderLaunchpadLabels() {
  clearElement(labelsEl);
  const scenario = GameState.getCurrentScenario();
  const progress = GameState.getSessionGoalProgress();

  labelsEl.appendChild(el('div', { className: 'launchpad-label-tag' },
    `→ ${COMPONENT_NAMES[currentComponent]}`
  ));

  labelsEl.appendChild(el('div', {
    className: 'launchpad-label launchpad-label-status',
    style: { top: '14px', right: '14px' },
  }, `${scenario.icon} ${progress.current}/${progress.total}`));

  labelsEl.appendChild(el('div', {
    className: 'launchpad-label',
    style: { top: '55%', left: '8px', maxWidth: '180px' },
  }, currentProblem.context));

  labelsEl.appendChild(el('div', {
    className: 'launchpad-label launchpad-label-equation',
    style: { top: '38%', right: '8px' },
  }, currentProblem.question));
}

function renderAnswerCard() {
  answerCardEl.style.display = 'block';
  launchArea.style.display = 'none';
  clearElement(answerCardEl);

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
  }, `Install ${COMPONENT_NAMES[currentComponent]}`);

  const feedbackArea = el('div', { style: { minHeight: '40px', marginTop: '12px' } });

  answerCardEl.append(
    el('div', {
      style: {
        fontSize: '0.75rem', fontWeight: '700', color: 'var(--accent)',
        marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1.5px', textAlign: 'center',
      },
    }, `Type your answer for ${COMPONENT_NAMES[currentComponent]}`),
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
    const result = GameState.recordRocketAnswer(currentComponent, isCorrect);

    submitBtn.disabled = true;
    answerInput.disabled = true;

    refreshRocketSVG();
    updateComponentList();
    refreshStatsBar(statsBar);
    refreshGoalBar(goalBar);

    if (isCorrect) {
      showPointsPopup(submitBtn, result.earned);
      clearElement(feedbackArea);
      feedbackArea.append(
        el('div', {
          style: { color: 'var(--good)', fontWeight: '600' },
          className: 'anim-bounce',
        }, `✅ ${COMPONENT_NAMES[currentComponent]} installed! +${result.earned} 🪙`),
      );
    } else {
      const correctStr = formatAnswer(currentProblem);
      clearElement(feedbackArea);
      feedbackArea.append(
        el('div', { style: { color: 'var(--warn)', fontWeight: '600' }, className: 'anim-shake' },
          `❌ Wrong! The answer was ${correctStr}.`),
        el('div', { style: { fontSize: '0.9rem', color: 'var(--soft)', marginTop: '4px' } },
          `The ${COMPONENT_NAMES[currentComponent].toLowerCase()} may fail during launch...`),
      );
      const app = document.getElementById('app');
      app.classList.add('screen-shake');
      setTimeout(() => app.classList.remove('screen-shake'), 500);
    }

    setTimeout(() => selectNextPendingComponent(), isCorrect ? 1500 : 2500);
  }
}

function getPlaceholder(problem) {
  if (!problem) return '?';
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

function showLaunchButton() {
  answerCardEl.style.display = 'none';
  launchArea.style.display = 'block';
  clearElement(launchArea);
  clearElement(labelsEl);
  refreshRocketSVG();

  const allCorrect = GameState.isRocketSuccess();
  const failedComponents = GameState.getFailedComponents();
  const scenario = GameState.getCurrentScenario();
  const progress = GameState.getSessionGoalProgress();

  currentComponent = null;
  updateComponentList();

  labelsEl.appendChild(el('div', {
    className: 'launchpad-label launchpad-label-status',
    style: { top: '14px', left: '50%', transform: 'translateX(-50%)' },
  }, allCorrect ? '✓ All systems green' : `⚠️ ${failedComponents.length} failed`));

  launchArea.append(
    el('div', { className: 'mt-md mb-lg' },
      el('p', { style: { fontSize: '1.1rem', fontWeight: '600', marginBottom: '6px' } },
        `Launch #${progress.current + 1} of ${progress.total} — ${scenario.title}`
      ),
      failedComponents.length > 0
        ? el('p', { style: { color: 'var(--warn)', fontSize: '0.9rem' } },
            `⚠️ Warning signs detected in ${failedComponents.length} component${failedComponents.length > 1 ? 's' : ''}...`)
        : el('p', { style: { color: 'var(--good)', fontSize: '0.9rem' } },
            '✓ Perfect calculations — ready to fly!'),
    ),
    el('button', {
      className: 'launch-btn',
      onClick: () => startLaunchSequence(allCorrect, failedComponents),
    }, '🚀 LAUNCH'),
  );
}

async function startLaunchSequence(success, failedComponents) {
  const launchBtn = launchArea.querySelector('.launch-btn');
  if (launchBtn) launchBtn.disabled = true;

  const bonus = GameState.recordLaunch(success);
  refreshStatsBar(statsBar);
  refreshGoalBar(goalBar);

  for (let i = 3; i >= 1; i--) {
    const countdownEl = el('div', { className: 'countdown-number' }, String(i));
    document.body.appendChild(countdownEl);
    await delay(1000);
    countdownEl.remove();
  }

  if (success) await launchSuccess(bonus);
  else await launchFailure(failedComponents);
}

async function launchSuccess(bonus) {
  const flashEl = el('div', { className: 'success-overlay' });
  document.body.appendChild(flashEl);

  createFlames(rocketWrap);
  rocketWrap.classList.add('rocket-liftoff');

  await delay(500);
  flashEl.remove();
  showConfetti(60, 3500);
  refreshStatsBar(statsBar);
  refreshGoalBar(goalBar);

  await delay(2000);

  if (GameState.checkSessionComplete()) {
    const earnedThisSession = GameState.get('galleons') - sessionStartGalleons;
    const completionBonus = 75;
    GameState.earnGalleons(completionBonus);
    refreshStatsBar(statsBar);
    showSessionComplete(
      GameState.getCurrentScenario(),
      'rocket',
      {
        problemsCorrect: GameState.get('session.problemsCorrect'),
        bestStreak: GameState.get('session.bestStreak'),
        galleonsEarned: earnedThisSession + completionBonus,
      },
      () => { GameState.startNewSession('rocket'); navigate('rocket-game'); },
      () => navigate('home'),
    );
    return;
  }

  clearElement(launchArea);
  launchArea.style.display = 'block';
  answerCardEl.style.display = 'none';

  const progress = GameState.getSessionGoalProgress();
  launchArea.append(
    el('div', { className: 'text-center', style: { animation: 'slideUp 0.5s ease' } },
      el('div', { style: { fontSize: '3.6rem', marginBottom: '8px' } }, '🎉'),
      el('h2', { style: { color: 'var(--good)', marginBottom: '6px' } }, 'Launch Successful!'),
      el('p', { style: { marginBottom: '6px' } },
        `Mission #${GameState.get('rocket.missionNumber')} • +${bonus} 🪙 bonus`
      ),
      el('p', { style: { fontSize: '0.95rem', color: 'var(--soft)', marginBottom: '20px' } },
        `${progress.current} of ${progress.total} launches complete this session`
      ),
      el('div', { style: { display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' } },
        el('button', {
          className: 'btn btn-primary btn-large',
          onClick: () => { GameState.resetRocketMission(); navigate('rocket-game'); },
        }, 'Next Launch 🚀'),
        el('button', {
          className: 'btn',
          onClick: () => navigate('home'),
        }, 'Home'),
      ),
    ),
  );

  if (GameState.canRedeem()) {
    setTimeout(() => toast('You can redeem $1!', 'gold', '💵'), 1200);
  }
}

async function launchFailure(failedComponents) {
  const flashEl = el('div', { className: 'flash-overlay' });
  document.body.appendChild(flashEl);

  const app = document.getElementById('app');
  app.classList.add('screen-shake');

  createExplosionDebris(rocketWrap);
  const svg = rocketWrap.querySelector('.rocket-svg');
  if (svg) svg.style.opacity = '0';

  await delay(800);
  flashEl.remove();
  app.classList.remove('screen-shake');

  await delay(1200);

  clearElement(launchArea);
  launchArea.style.display = 'block';
  answerCardEl.style.display = 'none';

  const failedList = failedComponents.map(name => {
    const problem = problems[name];
    const correctStr = problem ? formatAnswer(problem) : '?';
    return el('div', {
      style: {
        display: 'flex', alignItems: 'center', gap: '8px',
        padding: '8px 12px', background: 'var(--warn-soft)',
        borderRadius: 'var(--radius-sm)', marginBottom: '4px', fontSize: '0.9rem',
      },
    },
      el('span', { style: { color: 'var(--warn)', fontWeight: '700' } }, '✗'),
      el('span', {}, `${COMPONENT_NAMES[name]}: should have been ${correctStr}`),
    );
  });

  launchArea.append(
    el('div', { className: 'text-center', style: { animation: 'slideUp 0.5s ease' } },
      el('div', { style: { fontSize: '4rem', marginBottom: '12px' } }, '💥'),
      el('h2', { style: { color: 'var(--warn)', marginBottom: '8px' } }, 'MISSION FAILED'),
      el('p', { style: { fontSize: '1.05rem', marginBottom: '4px' } },
        `${failedComponents.length} component${failedComponents.length > 1 ? 's' : ''} had calculation errors.`
      ),
      el('p', { style: { color: 'var(--soft)', marginBottom: '16px', fontStyle: 'italic', fontSize: '0.9rem' } },
        'In real rockets, even one small mistake can cause a catastrophe. Every calculation matters!'
      ),
      el('div', { style: { maxWidth: '420px', margin: '0 auto 24px', textAlign: 'left' } }, ...failedList),
      el('div', { style: { display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' } },
        el('button', {
          className: 'btn btn-primary btn-large',
          onClick: () => { GameState.resetRocketMission(); navigate('rocket-game'); },
        }, 'Repair & Retry 🔧'),
        el('button', {
          className: 'btn',
          onClick: () => navigate('home'),
        }, 'Home'),
      ),
    ),
  );
}

function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
