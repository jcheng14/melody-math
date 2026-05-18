import { el } from '../utils/dom.js';
import { GameState } from '../state.js';

const PROGRESS_GOAL = 10;

const ENCOURAGE_START = [
  buddy => `${buddy} Let's get started!`,
  buddy => `${buddy} You can do this!`,
  buddy => `${buddy} First problem, here we go!`,
];

const ENCOURAGE_EARLY = [
  (buddy, n) => `${buddy} ${n} down, ${PROGRESS_GOAL - n} to go!`,
  (buddy, n) => `${buddy} Great start! ${PROGRESS_GOAL - n} more to go.`,
];

const ENCOURAGE_MID = [
  (buddy, n) => `${buddy} Halfway there! Keep going!`,
  (buddy, n) => `${buddy} You're doing great — ${PROGRESS_GOAL - n} left!`,
];

const ENCOURAGE_LATE = [
  (buddy, n) => `${buddy} Almost there! ${PROGRESS_GOAL - n} to go!`,
  (buddy, n) => `${buddy} So close to the goal!`,
];

const ENCOURAGE_DONE = [
  buddy => `${buddy} You crushed it! 🎉`,
  buddy => `${buddy} Pass complete!`,
];

function pickEncouragement(buddy, count) {
  const ratio = count / PROGRESS_GOAL;
  let pool;
  if (count === 0) pool = ENCOURAGE_START;
  else if (count >= PROGRESS_GOAL) pool = ENCOURAGE_DONE;
  else if (ratio < 0.4) pool = ENCOURAGE_EARLY;
  else if (ratio < 0.75) pool = ENCOURAGE_MID;
  else pool = ENCOURAGE_LATE;
  const fn = pool[Math.floor(Math.random() * pool.length)];
  return fn(buddy, count);
}

export function createBuddyProgress() {
  const wrapper = el('div', {});
  refreshBuddyProgress(wrapper);
  return wrapper;
}

export function refreshBuddyProgress(wrapper) {
  wrapper.innerHTML = '';
  const buddy = GameState.get('buddy') || '🦊';
  const count = Math.min(GameState.get('session.problemsCorrect'), PROGRESS_GOAL);
  const ratio = count / PROGRESS_GOAL;
  const pct = ratio * 100;

  const track = el('div', { className: 'buddy-track' },
    el('div', { className: 'progress-track' },
      el('div', { className: 'progress-fill', style: { width: `${pct}%` } }),
    ),
    el('div', {
      className: 'buddy-emoji',
      style: { left: `${Math.max(4, Math.min(96, pct))}%` },
    }, buddy),
  );

  wrapper.appendChild(track);
  wrapper.appendChild(el('div', { className: 'encouragement' }, pickEncouragement(buddy, count)));
}

export function progressGoalReached() {
  return GameState.get('session.problemsCorrect') > 0 &&
         GameState.get('session.problemsCorrect') % PROGRESS_GOAL === 0;
}

export function getProgressGoal() {
  return PROGRESS_GOAL;
}
