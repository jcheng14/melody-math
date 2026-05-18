import { el } from '../utils/dom.js';
import { GameState } from '../state.js';
import { navigate } from '../app.js';

export function renderProfileSelect() {
  const profiles = GameState.getProfiles();

  return el('div', { className: 'screen screen-center text-center' },
    el('div', { className: 'container' },
      el('h1', { className: 'title', style: { fontSize: '2.4rem', marginBottom: '8px' } }, 'MathIsFun!'),
      el('p', { className: 'subtitle mb-lg' }, 'Who\'s playing today?'),

      el('div', { className: 'profile-options' },
        ...Object.entries(profiles).map(([id, p]) =>
          el('button', {
            className: `profile-btn profile-btn-${id}`,
            onClick: () => {
              GameState.setProfile(id);
              navigate('home');
            },
          },
            el('span', { className: 'pf-icon' }, p.icon),
            el('span', { className: 'pf-text' },
              el('b', {}, p.name),
              el('span', { className: 'pf-sub' },
                id === 'melody' ? 'Cat care & fractions' : 'Rocket missions & math'
              ),
            ),
          ),
        ),
      ),

      el('p', { className: 'mt-xl', style: { fontSize: '0.85rem', color: 'var(--soft)' } },
        'Each player has their own progress, coins, and buddy.'
      ),
    ),
  );
}
