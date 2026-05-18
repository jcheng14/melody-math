import { el } from '../utils/dom.js';

export function showScenarioIntro(scenario, scene, onStart) {
  const overlay = el('div', { className: 'celebration-overlay scenario-intro-overlay' });

  const isCat = scene === 'cat';
  const urgencyColor = scenario.urgency === 'critical' || scenario.urgency === 'urgent'
    ? 'var(--warn)'
    : scenario.urgency === 'behind schedule'
    ? 'var(--gold)'
    : 'var(--good)';

  const goalText = isCat
    ? `Solve ${scenario.goalProblems} problems to complete the day`
    : `${scenario.goalLaunches} successful launch${scenario.goalLaunches > 1 ? 'es' : ''} needed`;

  const dismiss = () => {
    overlay.style.animation = 'fadeOut 0.25s ease forwards';
    setTimeout(() => overlay.remove(), 250);
    onStart && onStart();
  };

  const modal = el('div', { className: 'celebration-modal scenario-intro-modal' },
    el('div', { className: 'scenario-icon' }, scenario.icon),
    el('div', { className: 'scenario-title-tag' }, isCat ? "Today's Story" : "Today's Mission"),
    el('h2', { className: 'scenario-title' }, scenario.title),
    el('p', { className: 'scenario-story' }, scenario.story),

    el('div', { className: 'scenario-goal-row' },
      el('div', { className: 'scenario-goal-box' },
        el('div', { className: 'scenario-goal-label' }, '🎯 Today\'s Goal'),
        el('div', { className: 'scenario-goal-value' }, goalText),
      ),
      scenario.urgency ? el('div', {
        className: 'scenario-urgency-box',
        style: { borderColor: urgencyColor, color: urgencyColor },
      },
        el('div', { className: 'scenario-urgency-label' }, '⚡ Status'),
        el('div', { className: 'scenario-urgency-value', style: { textTransform: 'uppercase', letterSpacing: '0.5px' } },
          scenario.urgency
        ),
      ) : null,
    ),

    scenario.urgencyText ? el('p', {
      className: 'scenario-urgency-note',
      style: { color: urgencyColor },
    }, scenario.urgencyText) : null,

    el('button', {
      className: 'btn btn-primary btn-large',
      style: { marginTop: '20px' },
      onClick: dismiss,
    }, isCat ? 'Start Caring 🐾' : 'Start Mission 🚀'),
  );

  overlay.appendChild(modal);
  document.body.appendChild(overlay);
}

export function showSessionComplete(scenario, scene, stats, onPrimary, onSecondary) {
  const overlay = el('div', { className: 'celebration-overlay' });

  const dismiss = () => {
    overlay.style.animation = 'fadeOut 0.25s ease forwards';
    setTimeout(() => overlay.remove(), 250);
  };

  const modal = el('div', { className: 'celebration-modal scenario-complete-modal' },
    el('div', { className: 'celebration-emoji' }, '🌟'),
    el('div', { className: 'scenario-title-tag', style: { background: 'var(--good)', color: 'white' } }, 'Session Complete'),
    el('h2', { className: 'celebration-title' }, scenario.successTitle),
    el('p', { className: 'celebration-message' }, scenario.successMessage),

    el('div', { className: 'session-stats' },
      el('div', { className: 'session-stat' },
        el('div', { className: 'session-stat-num' }, String(stats.problemsCorrect)),
        el('div', { className: 'session-stat-label' }, 'correct'),
      ),
      el('div', { className: 'session-stat' },
        el('div', { className: 'session-stat-num' }, String(stats.bestStreak)),
        el('div', { className: 'session-stat-label' }, 'best streak'),
      ),
      el('div', { className: 'session-stat' },
        el('div', { className: 'session-stat-num' }, `+${stats.galleonsEarned}`),
        el('div', { className: 'session-stat-label' }, '🪙 earned'),
      ),
    ),

    el('p', {
      style: { fontSize: '0.85rem', color: 'var(--soft)', marginTop: '16px', fontStyle: 'italic' },
    }, 'Come back tomorrow for a new adventure!'),

    el('div', { style: { display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px', flexWrap: 'wrap' } },
      el('button', {
        className: 'btn btn-primary',
        onClick: () => { dismiss(); onPrimary && onPrimary(); },
      }, 'Keep Playing'),
      el('button', {
        className: 'btn',
        onClick: () => { dismiss(); onSecondary && onSecondary(); },
      }, 'Home'),
    ),
  );

  overlay.appendChild(modal);
  document.body.appendChild(overlay);
}
