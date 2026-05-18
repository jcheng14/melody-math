import { el } from '../utils/dom.js';

let containerEl = null;

function ensureContainer() {
  if (!containerEl || !document.body.contains(containerEl)) {
    containerEl = el('div', { className: 'toast-container' });
    document.body.appendChild(containerEl);
  }
  return containerEl;
}

export function toast(message, type = 'default', icon = null) {
  const container = ensureContainer();
  const classes = ['toast'];
  if (type === 'gold') classes.push('toast-gold');
  else if (type === 'good') classes.push('toast-good');
  else if (type === 'warn') classes.push('toast-warn');

  const t = el('div', { className: classes.join(' ') },
    icon ? el('span', {}, icon) : null,
    el('span', {}, message),
  );
  container.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}
