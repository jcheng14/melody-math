import { el } from '../utils/dom.js';
import { GameState } from '../state.js';
import { navigate } from '../app.js';

let activeTooltip = null;

function closeTooltip() {
  if (activeTooltip && activeTooltip.parentNode) activeTooltip.remove();
  activeTooltip = null;
  document.removeEventListener('click', onDocClick);
}

function onDocClick(e) {
  if (activeTooltip && !activeTooltip.contains(e.target) && !e.target.classList.contains('vocab-word')) {
    closeTooltip();
  }
}

function showVocabTooltip(wordEl, word, definition) {
  closeTooltip();
  const rect = wordEl.getBoundingClientRect();
  const tooltip = el('div', {
    className: 'vocab-tooltip',
    style: {
      position: 'fixed',
      top: `${rect.bottom + 8}px`,
      left: `${Math.max(12, Math.min(window.innerWidth - 280, rect.left + rect.width / 2 - 140))}px`,
    },
  },
    el('div', { className: 'vocab-tooltip-word' }, word),
    el('div', { className: 'vocab-tooltip-def' }, definition),
  );
  document.body.appendChild(tooltip);
  activeTooltip = tooltip;
  setTimeout(() => document.addEventListener('click', onDocClick), 50);
}

function parsePassage(passage, vocab) {
  // Split by [[word]] markers, wrapping vocab words in clickable spans
  const parts = [];
  const regex = /\[\[([^\]]+)\]\]/g;
  let lastIndex = 0;
  let match;
  let firstUse = new Set();

  while ((match = regex.exec(passage)) !== null) {
    if (match.index > lastIndex) {
      parts.push(passage.substring(lastIndex, match.index));
    }
    const word = match[1];
    const definition = vocab[word.toLowerCase()] || vocab[word];
    const isFirstUse = !firstUse.has(word.toLowerCase());
    firstUse.add(word.toLowerCase());

    const span = el('span', {
      className: 'vocab-word' + (isFirstUse ? ' vocab-word-first' : ''),
      onClick: (e) => {
        e.stopPropagation();
        if (definition) showVocabTooltip(e.currentTarget, word, definition);
      },
    }, word);
    parts.push(span);
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < passage.length) {
    parts.push(passage.substring(lastIndex));
  }

  return parts;
}

export function renderStoryReader(narrative, scenario, scene, onStart) {
  const profile = GameState.getProfileMeta();
  const isCat = scene === 'cat';

  // Split passage into paragraphs
  const paragraphs = narrative.passage.split(/\n\n+/);

  const goalText = isCat
    ? `Solve ${scenario.goalProblems} math problems`
    : `Complete ${scenario.goalLaunches} successful launch${scenario.goalLaunches > 1 ? 'es' : ''}`;

  const urgencyColor = scenario.urgency === 'critical' || scenario.urgency === 'urgent'
    ? 'var(--warn)'
    : scenario.urgency === 'behind schedule'
    ? 'var(--gold)'
    : 'var(--good)';

  const screen = el('div', { className: 'screen screen-center story-screen' },
    el('div', { className: 'story-container' },
      el('div', { className: 'story-header' },
        el('button', {
          className: 'btn btn-ghost',
          onClick: () => { closeTooltip(); navigate('home'); },
        }, '← Home'),
        el('div', { className: 'profile-pill' },
          el('span', {}, profile.icon),
          el('span', {}, profile.name),
        ),
        el('button', {
          className: 'btn btn-ghost',
          style: { fontSize: '0.85rem' },
          onClick: () => { closeTooltip(); navigate('profile-select'); },
          title: 'Switch player',
        }, '👥 Switch'),
      ),

      el('div', { className: 'story-card' },
        el('div', { className: 'story-meta' },
          el('span', { className: 'story-scenario-tag' },
            `${scenario.icon} ${isCat ? "Today's Story" : "Today's Mission Briefing"}`,
          ),
          el('span', { className: 'story-grade-tag' },
            `Grade ${GameState.get('grade')}`,
          ),
        ),

        el('h1', { className: 'story-title' }, narrative.title),

        el('div', { className: 'story-passage' },
          ...paragraphs.map(p =>
            el('p', { className: 'story-paragraph' }, ...parsePassage(p, narrative.vocab))
          ),
        ),

        el('div', { className: 'story-hint' },
          '💡 Tap any ', el('span', { style: { color: 'var(--accent)', fontWeight: '600', borderBottom: '2px dotted var(--accent)' } }, 'highlighted word'),
          ' to see what it means.',
        ),
      ),

      el('div', { className: 'story-mission-card' },
        el('div', { className: 'story-mission-row' },
          el('div', { className: 'story-mission-box' },
            el('div', { className: 'story-mission-label' }, '🎯 Your Goal'),
            el('div', { className: 'story-mission-value' }, goalText),
          ),
          scenario.urgency ? el('div', {
            className: 'story-mission-box',
            style: { borderColor: urgencyColor },
          },
            el('div', { className: 'story-mission-label' }, '⚡ Status'),
            el('div', {
              className: 'story-mission-value',
              style: { color: urgencyColor, textTransform: 'uppercase', letterSpacing: '0.5px' },
            }, scenario.urgency),
          ) : null,
        ),
        scenario.urgencyText ? el('p', {
          className: 'story-urgency-note',
          style: { color: urgencyColor },
        }, scenario.urgencyText) : null,
      ),

      el('div', { className: 'story-actions' },
        el('button', {
          className: 'btn btn-primary btn-large',
          onClick: () => { closeTooltip(); onStart && onStart(); },
        }, isCat ? 'Start Caring 🐾' : 'Start Mission 🚀'),
      ),
    ),
  );

  return screen;
}

export function getNarrativeVocab(narrative) {
  return Object.entries(narrative.vocab).map(([word, def]) => ({ word, def }));
}
