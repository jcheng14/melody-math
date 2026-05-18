import { el } from '../utils/dom.js';
import { GameState } from '../state.js';

export function createGoalBar() {
  const wrap = el('div', { className: 'goal-bar' });
  refreshGoalBar(wrap);
  return wrap;
}

export function refreshGoalBar(wrap) {
  wrap.innerHTML = '';
  const scenario = GameState.getCurrentScenario();
  if (!scenario) return;

  const progress = GameState.getSessionGoalProgress();
  const scene = GameState.get('session.scene');
  const goalLabel = scene === 'cat' ? scenario.goalLabel : `${progress.current}/${progress.total} launches`;

  wrap.appendChild(el('div', { className: 'goal-bar-header' },
    el('span', { className: 'goal-bar-icon' }, scenario.icon),
    el('div', { className: 'goal-bar-info' },
      el('div', { className: 'goal-bar-title' }, scenario.title),
      el('div', { className: 'goal-bar-progress' },
        scene === 'cat'
          ? `🎯 ${progress.current} of ${progress.total} ${scenario.goalLabel.toLowerCase()}`
          : `🎯 ${goalLabel}`
      ),
    ),
    el('div', { className: 'goal-bar-pct' }, `${Math.round(progress.pct)}%`),
  ));

  wrap.appendChild(el('div', { className: 'goal-bar-track' },
    el('div', {
      className: 'goal-bar-fill',
      style: { width: `${progress.pct}%` },
    }),
  ));
}
