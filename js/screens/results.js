import { el } from '../utils/dom.js';
import { GameState } from '../state.js';
import { navigate } from '../app.js';
import { createCatAvatar } from '../components/cat-avatar.js';

export function renderResults() {
  const scenario = GameState.get('currentScenario');
  const session = GameState.get('session');
  const accuracy = session.problemsAttempted > 0
    ? Math.round((session.problemsCorrect / session.problemsAttempted) * 100)
    : 0;

  return el('div', { className: 'screen screen-center text-center' },
    el('div', { className: 'container' },
      el('button', {
        className: 'btn btn-ghost',
        style: { alignSelf: 'flex-start', marginBottom: '16px' },
        onClick: () => navigate(scenario === 'cat' ? 'cat-game' : 'rocket-game'),
      }, '← Back to Game'),

      el('h1', { className: 'title mb-lg' }, 'Your Progress'),

      scenario === 'cat' ? renderCatResults() : renderRocketResults(),

      el('div', { className: 'card mt-lg', style: { maxWidth: '400px', margin: '24px auto' } },
        el('h3', { style: { marginBottom: '12px' } }, 'Session Stats'),
        createStatRow('Problems Attempted', session.problemsAttempted),
        createStatRow('Correct Answers', session.problemsCorrect),
        createStatRow('Accuracy', `${accuracy}%`),
        createStatRow('Best Streak', `🔥 ${session.bestStreak}`),
        createStatRow('Current Difficulty', GameState.get('difficulty.current')),
      ),

      el('div', { className: 'row gap-md mt-lg', style: { justifyContent: 'center' } },
        el('button', {
          className: 'btn btn-primary',
          onClick: () => navigate(scenario === 'cat' ? 'cat-game' : 'rocket-game'),
        }, 'Keep Playing'),
        el('button', {
          className: 'btn btn-outline',
          onClick: () => navigate('topic-select'),
        }, 'Change Topic'),
        el('button', {
          className: 'btn btn-ghost',
          onClick: () => navigate('home'),
        }, 'Home'),
      ),
    ),
  );
}

function renderCatResults() {
  const cat = GameState.get('cat');
  const appearance = GameState.getCatAppearance();

  const statusMessages = {
    happy: `${cat.name} is healthy and happy! Great job taking care of your kitten!`,
    hungry: `${cat.name} is getting hungry. Try to be more careful with portions!`,
    sick: `${cat.name} is feeling sick. Wrong measurements made your kitty unwell...`,
    critical: `${cat.name} is in critical condition! Please be more careful with calculations!`,
  };

  return el('div', {},
    createCatAvatar(appearance),
    el('p', {
      style: {
        fontSize: '1.1rem',
        marginTop: '16px',
        color: appearance === 'happy' ? 'var(--color-correct)' : 'var(--color-wrong)',
        fontWeight: '500',
      },
    }, statusMessages[appearance]),
    el('p', {
      style: { color: 'var(--color-text-muted)', marginTop: '8px' },
    }, `${cat.mealsServed} meals served so far`),
  );
}

function renderRocketResults() {
  const rocket = GameState.get('rocket');
  const history = rocket.launchHistory || [];
  const successes = history.filter(h => h.success).length;

  return el('div', {},
    el('div', { style: { fontSize: '4rem', marginBottom: '8px' } }, '🚀'),
    el('p', { style: { fontSize: '1.1rem', fontWeight: '500' } },
      `${successes} successful launches out of ${history.length} missions`
    ),
    history.length > 0 ? el('div', {
      style: { display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '12px' },
    },
      ...history.map(h =>
        el('div', {
          className: `mission-badge ${h.success ? 'mission-success' : 'mission-failure'}`,
        }, `#${h.mission}`)
      ),
    ) : null,
  );
}

function createStatRow(label, value) {
  return el('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '8px 0',
      borderBottom: '1px solid #eee',
    },
  },
    el('span', { style: { color: 'var(--color-text-muted)' } }, label),
    el('span', { style: { fontWeight: '600' } }, String(value)),
  );
}
