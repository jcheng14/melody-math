import { el } from '../utils/dom.js';

export function createRocketSVG(components) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 120 280');
  svg.classList.add('rocket-svg');

  const statusColor = (name) => {
    const s = components[name]?.status;
    if (s === 'correct') return '#6eaa6e';
    if (s === 'failed') return '#e2725b';
    return '#a8a39a';
  };

  const statusClass = (name) => {
    const s = components[name]?.status;
    if (s === 'correct') return 'rocket-component-correct';
    if (s === 'failed') return 'rocket-component-failed';
    return '';
  };

  svg.innerHTML = `
    <defs>
      <linearGradient id="rocket-shine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="white" stop-opacity="0"/>
        <stop offset="50%" stop-color="white" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="white" stop-opacity="0"/>
      </linearGradient>
    </defs>

    <!-- Nose cone (payload) -->
    <g class="rocket-component ${statusClass('payload')}" data-component="payload">
      <path d="M 60 8 L 88 70 L 32 70 Z" fill="${statusColor('payload')}" stroke="#444038" stroke-width="2"/>
      <path d="M 60 8 L 88 70 L 32 70 Z" fill="url(#rocket-shine)"/>
      <text x="60" y="55" text-anchor="middle" font-size="10" fill="white" font-weight="bold">PAY</text>
    </g>

    <!-- Window -->
    <circle cx="60" cy="50" r="9" fill="#bce0e6" stroke="#444038" stroke-width="2"/>
    <circle cx="58" cy="48" r="3" fill="white" opacity="0.7"/>

    <!-- Upper body (cables) -->
    <g class="rocket-component ${statusClass('cables')}" data-component="cables">
      <rect x="32" y="70" width="56" height="55" rx="3" fill="${statusColor('cables')}" stroke="#444038" stroke-width="2"/>
      <rect x="32" y="70" width="56" height="55" rx="3" fill="url(#rocket-shine)"/>
      <line x1="42" y1="75" x2="42" y2="120" stroke="#2c2a26" stroke-width="2" stroke-dasharray="4 3" opacity="0.6"/>
      <line x1="52" y1="75" x2="52" y2="120" stroke="#2c2a26" stroke-width="2" stroke-dasharray="4 3" opacity="0.6"/>
      <line x1="68" y1="75" x2="68" y2="120" stroke="#2c2a26" stroke-width="2" stroke-dasharray="4 3" opacity="0.6"/>
      <line x1="78" y1="75" x2="78" y2="120" stroke="#2c2a26" stroke-width="2" stroke-dasharray="4 3" opacity="0.6"/>
      <text x="60" y="100" text-anchor="middle" font-size="10" fill="white" font-weight="bold">CBL</text>
    </g>

    <!-- Middle body (electricity) -->
    <g class="rocket-component ${statusClass('electricity')}" data-component="electricity">
      <rect x="32" y="125" width="56" height="55" rx="3" fill="${statusColor('electricity')}" stroke="#444038" stroke-width="2"/>
      <rect x="32" y="125" width="56" height="55" rx="3" fill="url(#rocket-shine)"/>
      <path d="M 55 132 L 50 150 L 58 148 L 53 168 L 68 145 L 60 147 L 65 132 Z" fill="#fff9c4" opacity="0.85"/>
      <text x="60" y="175" text-anchor="middle" font-size="10" fill="white" font-weight="bold">PWR</text>
    </g>

    <!-- Lower body (fuel) -->
    <g class="rocket-component ${statusClass('fuel')}" data-component="fuel">
      <rect x="32" y="180" width="56" height="55" rx="3" fill="${statusColor('fuel')}" stroke="#444038" stroke-width="2"/>
      <rect x="32" y="180" width="56" height="55" rx="3" fill="url(#rocket-shine)"/>
      <rect x="40" y="190" width="40" height="5" rx="2" fill="rgba(255,255,255,0.35)"/>
      <rect x="40" y="200" width="40" height="5" rx="2" fill="rgba(255,255,255,0.35)"/>
      <rect x="40" y="210" width="40" height="5" rx="2" fill="rgba(255,255,255,0.35)"/>
      <text x="60" y="230" text-anchor="middle" font-size="10" fill="white" font-weight="bold">FUEL</text>
    </g>

    <!-- Fins -->
    <polygon points="32,210 12,250 32,235" fill="#5c5650" stroke="#2c2a26" stroke-width="1"/>
    <polygon points="88,210 108,250 88,235" fill="#5c5650" stroke="#2c2a26" stroke-width="1"/>

    <!-- Nozzle -->
    <path d="M 40 235 L 36 260 Q 60 270 84 260 L 80 235" fill="#3c3833" stroke="#2c2a26" stroke-width="2"/>
  `;

  return svg;
}

export function createLaunchpad(components, options = {}) {
  // Full launchpad scene: rocket on a pad with sky, ground, gantry, and labels around it
  const wrap = el('div', { className: 'launchpad' });
  const sky = el('div', { className: 'launchpad-sky' });
  const ground = el('div', { className: 'launchpad-ground' });
  const stars = el('div', { className: 'launchpad-stars' });
  for (let i = 0; i < 15; i++) {
    stars.appendChild(el('div', {
      className: 'star',
      style: {
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 60}%`,
        animationDelay: `${Math.random() * 3}s`,
      },
    }, '✦'));
  }

  const rocketWrap = el('div', { className: 'launchpad-rocket' });
  rocketWrap.appendChild(createRocketSVG(components));

  const gantryLeft = el('div', { className: 'launchpad-gantry launchpad-gantry-left' });
  const gantryRight = el('div', { className: 'launchpad-gantry launchpad-gantry-right' });

  // Label area on the launchpad — where math context lives
  const labelArea = el('div', { className: 'launchpad-labels', id: 'launchpad-labels' });

  wrap.append(sky, stars, gantryLeft, gantryRight, rocketWrap, ground, labelArea);
  return wrap;
}

export function getLaunchpadRocket(launchpad) {
  return launchpad.querySelector('.launchpad-rocket');
}

export function getLaunchpadLabels(launchpad) {
  return launchpad.querySelector('.launchpad-labels');
}

export function createExplosionDebris(container) {
  const colors = ['#e2725b', '#ff8a5b', '#ffab00', '#5c5650', '#a8a39a'];

  const explosionContainer = el('div', { className: 'explosion-container' });

  for (let i = 0; i < 24; i++) {
    const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.5;
    const distance = 100 + Math.random() * 240;
    const ex = Math.cos(angle) * distance;
    const ey = Math.sin(angle) * distance - 60;
    const er = (Math.random() - 0.5) * 720;
    const size = 8 + Math.random() * 24;
    const color = colors[i % colors.length];

    explosionContainer.appendChild(el('div', {
      className: 'debris',
      style: {
        left: '50%',
        top: '40%',
        '--ex': `${ex}px`,
        '--ey': `${ey}px`,
        '--er': `${er}deg`,
        '--size': `${size}px`,
        '--color': color,
        background: color,
        width: `${size}px`,
        height: `${size}px`,
        animationDelay: `${Math.random() * 0.2}s`,
      },
    }));
  }

  container.appendChild(explosionContainer);
  setTimeout(() => explosionContainer.remove(), 2000);
}

export function createFlames(container) {
  const flameWrap = el('div', { className: 'flame-wrap' });
  const colors = ['#e2725b', '#ff8a5b', '#ffab00', '#ff6b3b'];
  for (let i = 0; i < 8; i++) {
    flameWrap.appendChild(el('div', {
      className: 'flame-particle',
      style: {
        left: `${30 + Math.random() * 40}%`,
        width: `${10 + Math.random() * 14}px`,
        height: `${20 + Math.random() * 30}px`,
        background: colors[i % colors.length],
        animationDelay: `${Math.random() * 0.3}s`,
        opacity: '0.85',
      },
    }));
  }
  container.appendChild(flameWrap);
}
