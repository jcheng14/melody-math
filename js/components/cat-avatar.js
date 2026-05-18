import { el } from '../utils/dom.js';

const CAT_COLORS = {
  happy: { body: '#fcb88e', dark: '#e89368', cheek: '#ffc4b8', belly: '#fff0e3' },
  hungry: { body: '#fcb88e', dark: '#d68868', cheek: '#ffd0bf', belly: '#fff0e3' },
  sick: { body: '#d4b29e', dark: '#a88a78', cheek: '#c9a890', belly: '#ebd9c9' },
  critical: { body: '#b89d8b', dark: '#8c7565', cheek: '#a8927e', belly: '#d4c2b0' },
};

export function createCatSVG(appearance = 'happy') {
  const c = CAT_COLORS[appearance];
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 240 240');
  svg.classList.add('cat-svg');
  svg.innerHTML = `
    <defs>
      <radialGradient id="cat-shine" cx="0.35" cy="0.25">
        <stop offset="0%" stop-color="white" stop-opacity="0.4"/>
        <stop offset="100%" stop-color="white" stop-opacity="0"/>
      </radialGradient>
      <filter id="cat-shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity="0.15"/>
      </filter>
    </defs>

    <!-- Tail -->
    <path class="cat-tail" d="M 190 165 Q 220 145 215 110 Q 213 95 200 100"
          fill="none" stroke="${c.dark}" stroke-width="14" stroke-linecap="round"
          style="transform-origin: 190px 165px;"/>
    <path d="M 190 165 Q 220 145 215 110 Q 213 95 200 100"
          fill="none" stroke="${c.body}" stroke-width="10" stroke-linecap="round"/>

    <!-- Back paws -->
    <ellipse cx="78" cy="210" rx="22" ry="13" fill="${c.dark}"/>
    <ellipse cx="162" cy="210" rx="22" ry="13" fill="${c.dark}"/>

    <!-- Body -->
    <ellipse class="cat-body" cx="120" cy="170" rx="68" ry="55" fill="${c.body}" filter="url(#cat-shadow)"/>
    <!-- Belly -->
    <ellipse cx="120" cy="180" rx="40" ry="32" fill="${c.belly}"/>

    <!-- Front paws -->
    <ellipse cx="92" cy="218" rx="18" ry="10" fill="${c.dark}"/>
    <ellipse cx="148" cy="218" rx="18" ry="10" fill="${c.dark}"/>
    <ellipse cx="92" cy="216" rx="14" ry="6" fill="${c.belly}"/>
    <ellipse cx="148" cy="216" rx="14" ry="6" fill="${c.belly}"/>

    <!-- Head -->
    <circle class="cat-head" cx="120" cy="100" r="58" fill="${c.body}" filter="url(#cat-shadow)"/>

    <!-- Left ear -->
    <path class="cat-ear cat-ear-left" d="M 70 65 L 60 25 L 95 55 Z" fill="${c.body}"
          style="transform-origin: 70px 55px;"/>
    <path d="M 75 60 L 68 32 L 90 55 Z" fill="${c.cheek}"/>

    <!-- Right ear -->
    <path class="cat-ear cat-ear-right" d="M 170 65 L 180 25 L 145 55 Z" fill="${c.body}"
          style="transform-origin: 170px 55px;"/>
    <path d="M 165 60 L 172 32 L 150 55 Z" fill="${c.cheek}"/>

    <!-- Cheek blushes -->
    <ellipse class="cat-cheek-left" cx="78" cy="115" rx="12" ry="7" fill="#ff9bb0" opacity="0.55"/>
    <ellipse class="cat-cheek-right" cx="162" cy="115" rx="12" ry="7" fill="#ff9bb0" opacity="0.55"/>

    <!-- Face -->
    <g class="cat-face">
      <!-- Eyes (big and round) -->
      <ellipse class="cat-eye-bg cat-eye-bg-left" cx="98" cy="100" rx="11" ry="14" fill="white"/>
      <ellipse class="cat-eye-bg cat-eye-bg-right" cx="142" cy="100" rx="11" ry="14" fill="white"/>
      <circle class="cat-eye cat-eye-left" cx="98" cy="102" r="9" fill="#2c2a26"/>
      <circle class="cat-eye cat-eye-right" cx="142" cy="102" r="9" fill="#2c2a26"/>
      <!-- Eye shine -->
      <circle cx="101" cy="98" r="3" fill="white"/>
      <circle cx="145" cy="98" r="3" fill="white"/>
      <circle cx="96" cy="105" r="1.5" fill="white"/>
      <circle cx="140" cy="105" r="1.5" fill="white"/>

      <!-- Nose -->
      <path class="cat-nose" d="M 115 122 Q 120 128 125 122 Q 122 130 120 130 Q 118 130 115 122 Z"
            fill="#e8788c"/>

      <!-- Mouth -->
      <path class="cat-mouth" d="M 105 134 Q 120 148 135 134" fill="none"
            stroke="${c.dark}" stroke-width="2.5" stroke-linecap="round"/>

      <!-- Whiskers -->
      <line x1="50" y1="118" x2="82" y2="120" stroke="${c.dark}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      <line x1="48" y1="128" x2="80" y2="126" stroke="${c.dark}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      <line x1="158" y1="120" x2="190" y2="118" stroke="${c.dark}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      <line x1="160" y1="126" x2="192" y2="128" stroke="${c.dark}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
    </g>

    <!-- Highlight on head -->
    <ellipse cx="100" cy="80" rx="20" ry="14" fill="url(#cat-shine)"/>
  `;
  return svg;
}

function applyHungryFace(svg) {
  const mouth = svg.querySelector('.cat-mouth');
  if (mouth) mouth.setAttribute('d', 'M 105 142 Q 120 134 135 142');
}

function applySickFace(svg) {
  const leftEye = svg.querySelector('.cat-eye-left');
  const rightEye = svg.querySelector('.cat-eye-right');
  const leftBg = svg.querySelector('.cat-eye-bg-left');
  const rightBg = svg.querySelector('.cat-eye-bg-right');
  const mouth = svg.querySelector('.cat-mouth');
  // Squinted eyes
  if (leftBg) leftBg.setAttribute('ry', '4');
  if (rightBg) rightBg.setAttribute('ry', '4');
  if (leftEye) leftEye.setAttribute('r', '3');
  if (rightEye) rightEye.setAttribute('r', '3');
  if (mouth) mouth.setAttribute('d', 'M 105 144 Q 120 134 135 144');
}

export function createCatAvatar(appearance, sizeScale = 1) {
  const container = el('div', {
    className: `cat-avatar-container cat-state-${appearance}`,
    style: { transform: `scale(${sizeScale})` },
  });
  const svg = createCatSVG(appearance);
  container.appendChild(svg);

  if (appearance === 'hungry') applyHungryFace(svg);
  if (appearance === 'sick' || appearance === 'critical') applySickFace(svg);
  if (appearance === 'critical') {
    container.appendChild(el('div', { className: 'cat-tear cat-tear-left' }));
    container.appendChild(el('div', { className: 'cat-tear cat-tear-right' }));
  }

  return container;
}

export function updateCatAvatar(container, appearance) {
  container.className = `cat-avatar-container cat-state-${appearance}`;
  container.innerHTML = '';
  const svg = createCatSVG(appearance);
  container.appendChild(svg);

  if (appearance === 'hungry') applyHungryFace(svg);
  if (appearance === 'sick' || appearance === 'critical') applySickFace(svg);
  if (appearance === 'critical') {
    container.appendChild(el('div', { className: 'cat-tear cat-tear-left' }));
    container.appendChild(el('div', { className: 'cat-tear cat-tear-right' }));
  }
}

export function setCatSize(container, scale) {
  container.style.transform = `scale(${scale})`;
}

export function showCatBubble(container, text) {
  const existing = container.querySelector('.cat-bubble');
  if (existing) existing.remove();

  const bubble = el('div', { className: 'cat-bubble' }, text);
  container.appendChild(bubble);

  setTimeout(() => bubble.remove(), 2500);
}
