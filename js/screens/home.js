import { el } from '../utils/dom.js';
import { GameState } from '../state.js';
import { navigate } from '../app.js';

export function renderHome() {
  const profile = GameState.getProfileMeta();
  const galleons = GameState.get('galleons');
  const dollars = GameState.get('dollarsEarned');
  const buddy = GameState.get('buddy');
  const totalSessions = GameState.get('totalSessions') || 0;
  const currentSession = GameState.get('session');
  const ongoingScenario = (currentSession && currentSession.scene && !currentSession.goalReached)
    ? GameState.getCurrentScenario()
    : null;

  return el('div', { className: 'screen screen-center text-center' },
    el('div', { className: 'container' },
      el('div', { className: 'header-bar', style: { justifyContent: 'space-between' } },
        el('button', {
          className: 'btn btn-ghost',
          onClick: () => navigate('profile-select'),
        }, '👥 Switch player'),
        el('div', { className: 'profile-pill' },
          el('span', {}, profile.icon),
          el('span', {}, `${profile.name}'s game`),
        ),
        el('div', { className: 'score-chip coins', title: '1000 Galleons = $1' },
          el('span', { className: 'icon' }, '🪙'),
          el('span', {}, String(galleons)),
        ),
      ),

      el('h1', { className: 'title', style: { fontSize: '2.4rem', marginTop: '16px', marginBottom: '6px' } }, 'MathIsFun!'),
      el('p', { className: 'subtitle mb-lg' },
        `Welcome back, ${profile.name}! ${totalSessions > 0 ? `Session #${totalSessions + (ongoingScenario ? 0 : 1)}.` : 'Pick a game to start your first adventure.'}`
      ),

      ongoingScenario ? renderOngoingBanner(ongoingScenario, currentSession) : null,

      el('div', { className: 'row row-mobile-stack gap-lg mt-lg' },
        createScenarioCard('cat', ongoingScenario && currentSession.scene === 'cat'),
        createScenarioCard('rocket', ongoingScenario && currentSession.scene === 'rocket'),
      ),

      el('div', { className: 'mt-xl text-center' },
        renderBuddyPicker(buddy),
      ),

      dollars > 0 ? el('p', {
        className: 'mt-lg',
        style: { color: 'var(--good)', fontWeight: '600' },
      }, `🎉 ${profile.name} has earned $${dollars} so far!`) : null,

      el('div', { className: 'mt-xl' },
        el('button', {
          className: 'btn btn-ghost',
          style: { fontSize: '0.8rem' },
          onClick: () => {
            if (confirm(`Reset all of ${profile.name}'s progress? This cannot be undone.`)) {
              GameState.reset();
              navigate('home');
            }
          },
        }, 'Reset my progress'),
      ),
    ),
  );
}

function renderOngoingBanner(scenario, session) {
  const progress = GameState.getSessionGoalProgress();
  return el('div', {
    className: 'ongoing-banner',
    style: {
      background: 'var(--accent-soft)',
      border: '1px solid var(--accent)',
      borderRadius: 'var(--radius)',
      padding: '12px 16px',
      margin: '16px auto 0',
      maxWidth: '500px',
      textAlign: 'left',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
  },
    el('div', { style: { fontSize: '2rem', lineHeight: '1' } }, scenario.icon),
    el('div', { style: { flex: '1' } },
      el('div', { style: { fontSize: '0.7rem', fontWeight: '700', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '1px' } },
        'In progress'
      ),
      el('div', { style: { fontWeight: '600', color: 'var(--ink)' } }, scenario.title),
      el('div', { style: { fontSize: '0.8rem', color: 'var(--soft)' } },
        `${Math.round(progress.pct)}% complete — ${progress.current} of ${progress.total}`
      ),
    ),
  );
}

function createScenarioCard(type, isActive) {
  const isCat = type === 'cat';

  return el('div', {
    className: `card card-interactive col ${isCat ? 'card-cat' : 'card-rocket'}`,
    style: { textAlign: 'center', padding: '28px 24px' },
    onClick: () => {
      GameState.set('currentScenario', type);
      navigate('grade-select');
    },
  },
    el('div', { style: { fontSize: '3.6rem', marginBottom: '12px', lineHeight: '1' } }, isCat ? '🐱' : '🚀'),
    el('h2', { style: { fontSize: '1.4rem', marginBottom: '6px', color: 'var(--ink)' } },
      isCat ? 'Cat Care' : 'Rocket Launch'
    ),
    el('p', { className: 'subtitle', style: { marginBottom: '12px', fontSize: '0.9rem' } },
      isCat
        ? 'Use math to feed and care for kitty'
        : 'Solve every component to launch safely'
    ),
    isActive ? el('div', {
      style: {
        marginTop: '8px',
        display: 'inline-block',
        padding: '4px 12px',
        background: 'var(--accent)',
        color: 'white',
        borderRadius: '999px',
        fontSize: '0.8rem',
        fontWeight: '600',
      },
    }, '▶ Continue today\'s story') : el('div', {
      style: {
        marginTop: '8px',
        display: 'inline-block',
        padding: '4px 12px',
        background: 'var(--gold-soft)',
        color: '#6b5d20',
        borderRadius: '999px',
        fontSize: '0.8rem',
        fontWeight: '600',
      },
    }, 'New story awaits'),
  );
}

function renderBuddyPicker(current) {
  const buddies = GameState.getBuddies();
  return el('div', {},
    el('p', { style: { fontSize: '0.85rem', color: 'var(--soft)', marginBottom: '8px' } },
      'Pick your buddy (rides your progress bar):'
    ),
    el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', maxWidth: '400px', margin: '0 auto' } },
      ...buddies.map(b =>
        el('button', {
          className: 'btn',
          style: {
            padding: '6px 10px',
            fontSize: '1.3rem',
            minWidth: 'auto',
            minHeight: 'auto',
            background: b === current ? 'var(--accent-soft)' : 'var(--card)',
            borderColor: b === current ? 'var(--accent)' : 'var(--line)',
          },
          onClick: () => {
            GameState.set('buddy', b);
            navigate('home');
          },
        }, b)
      ),
    ),
  );
}
