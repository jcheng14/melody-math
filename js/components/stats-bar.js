import { el } from '../utils/dom.js';
import { GameState } from '../state.js';
import { toast } from './toast.js';
import { showConfetti } from './celebration.js';

export function createStatsBar() {
  const bar = el('div', { className: 'stats-bar' });
  refreshStatsBar(bar);
  return bar;
}

export function refreshStatsBar(bar) {
  bar.innerHTML = '';
  const profile = GameState.getProfileMeta();
  const galleons = GameState.get('galleons');
  const dollars = GameState.get('dollarsEarned');
  const streak = GameState.get('session.currentStreak');

  if (profile) {
    bar.appendChild(el('div', { className: 'profile-pill' },
      el('span', {}, profile.icon),
      el('span', {}, profile.name),
    ));
  }

  bar.appendChild(el('div', { className: 'score-chip coins', title: '1000 Galleons = $1' },
    el('span', { className: 'icon' }, '🪙'),
    el('span', {}, String(galleons)),
  ));

  if (streak > 0) {
    bar.appendChild(el('div', { className: 'score-chip streak' },
      el('span', { className: 'icon' }, '🔥'),
      el('span', {}, String(streak)),
    ));
  }

  if (dollars > 0) {
    bar.appendChild(el('div', { className: 'score-chip', title: 'Dollars redeemed' },
      el('span', { className: 'icon' }, '💵'),
      el('span', {}, `$${dollars}`),
    ));
  }

  if (GameState.canRedeem()) {
    const chip = el('button', {
      className: 'redeem-chip',
      onClick: () => {
        if (GameState.redeemDollar()) {
          showConfetti(30, 2500);
          toast('You earned $1! 💵', 'gold', '🎉');
          refreshStatsBar(bar);
        }
      },
    }, '💵 Redeem $1');
    bar.appendChild(chip);
  }
}
