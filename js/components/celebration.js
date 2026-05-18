import { el } from '../utils/dom.js';

const CONFETTI_EMOJIS = ['🎉', '🎊', '⭐', '✨', '🌟', '💫', '🪄', '🎈'];

export function showConfetti(count = 40, duration = 3000) {
  const layer = el('div', { className: 'confetti-layer' });
  document.body.appendChild(layer);

  for (let i = 0; i < count; i++) {
    const piece = el('span', {
      className: 'confetti-piece',
      style: {
        left: `${Math.random() * 100}%`,
        animationDuration: `${2 + Math.random() * 2}s`,
        animationDelay: `${Math.random() * 0.6}s`,
        fontSize: `${1 + Math.random() * 1.2}rem`,
      },
    }, CONFETTI_EMOJIS[Math.floor(Math.random() * CONFETTI_EMOJIS.length)]);
    layer.appendChild(piece);
  }

  setTimeout(() => layer.remove(), duration);
}

export function showCelebration({ emoji, title, message, reward, primaryLabel = 'Keep Going!', onPrimary, secondaryLabel, onSecondary }) {
  const overlay = el('div', { className: 'celebration-overlay' });

  const dismiss = () => {
    overlay.style.animation = 'fadeOut 0.25s ease forwards';
    setTimeout(() => overlay.remove(), 250);
  };

  const modal = el('div', { className: 'celebration-modal' },
    el('div', { className: 'celebration-emoji' }, emoji || '🎉'),
    el('div', { className: 'celebration-title' }, title || 'Awesome!'),
    message ? el('div', { className: 'celebration-message' }, message) : null,
    reward ? el('div', { className: 'celebration-reward' },
      el('span', {}, '🪙'),
      el('span', {}, `+${reward.amount} ${reward.label || 'Galleons'}`),
    ) : null,
    el('div', { style: { display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' } },
      el('button', {
        className: 'btn btn-primary',
        onClick: () => { dismiss(); onPrimary && onPrimary(); },
      }, primaryLabel),
      secondaryLabel ? el('button', {
        className: 'btn',
        onClick: () => { dismiss(); onSecondary && onSecondary(); },
      }, secondaryLabel) : null,
    ),
  );

  overlay.appendChild(modal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) dismiss();
  });

  document.body.appendChild(overlay);
  return dismiss;
}

export function showPointsPopup(targetEl, amount) {
  if (!targetEl) return;
  const rect = targetEl.getBoundingClientRect();
  const popup = el('div', {
    className: 'points-popup',
    style: {
      left: `${rect.left + rect.width / 2}px`,
      top: `${rect.top + window.scrollY - 8}px`,
      transform: 'translateX(-50%)',
      position: 'fixed',
    },
  }, `+${amount} 🪙`);
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 1500);
}
