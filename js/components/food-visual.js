import { el } from '../utils/dom.js';

const ITEM_EMOJI = {
  fish: '🐟',
  treat: '🍪',
  kibble: '🥣',
  mouse: '🐭',
  toy: '🧶',
  cup: '🥛',
  bowl: '🥣',
};

function fractionToPct(num, den) {
  if (den === 0) return 0;
  return Math.min(150, (num / den) * 100);
}

function createMeasuringCup(label, num, den, color = 'var(--accent)') {
  const pct = fractionToPct(num, den);
  return el('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '4px',
    },
  },
    el('div', {
      style: {
        position: 'relative',
        width: '52px',
        height: '70px',
        background: 'rgba(255,255,255,0.7)',
        border: '3px solid #b8b8a8',
        borderRadius: '6px 6px 14px 14px',
        overflow: 'hidden',
        boxShadow: 'inset 0 -2px 4px rgba(0,0,0,0.05)',
      },
    },
      el('div', {
        style: {
          position: 'absolute',
          bottom: '0',
          left: '0',
          right: '0',
          height: `${Math.min(100, pct)}%`,
          background: `linear-gradient(180deg, ${color}, ${color}cc)`,
          transition: 'height 0.6s ease',
        },
      }),
      // Measure lines
      ...[25, 50, 75].map(y => el('div', {
        style: {
          position: 'absolute',
          right: '0',
          top: `${100 - y}%`,
          width: '8px',
          height: '1px',
          background: 'rgba(0,0,0,0.18)',
        },
      })),
    ),
    el('div', {
      style: { fontSize: '0.9rem', fontWeight: '700', color: 'var(--ink)' },
    }, label),
  );
}

function createCountVisual(count, item, maxShow = 12) {
  const emoji = ITEM_EMOJI[item] || '⭐';
  const shown = Math.min(count, maxShow);
  const pieces = [];
  for (let i = 0; i < shown; i++) {
    pieces.push(el('span', {
      style: {
        fontSize: '1.3rem',
        animation: `fadeIn 0.3s ease ${i * 0.04}s backwards`,
      },
    }, emoji));
  }
  return el('div', {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '4px',
      justifyContent: 'center',
      maxWidth: '180px',
    },
  },
    ...pieces,
    count > maxShow ? el('span', {
      style: { fontSize: '0.85rem', fontWeight: '700', color: 'var(--soft)', alignSelf: 'center' },
    }, `+${count - maxShow}`) : null,
  );
}

export function createFoodVisual(problem) {
  if (!problem) return el('div');

  // Fraction-based problems: show measuring cups/bowls
  if (problem.type && problem.type.startsWith('fraction')) {
    return renderFractionVisual(problem);
  }

  // Whole-number problems: show countable items
  if (problem.visual && problem.visual.kind === 'count') {
    return renderCountVisual(problem);
  }

  // Decimal/percentage: simple beaker
  if (problem.type && (problem.type.startsWith('decimal') || problem.type === 'percentage')) {
    return renderDecimalVisual(problem);
  }

  return el('div');
}

function renderFractionVisual(problem) {
  const { operands, operation } = problem;
  const opSymbol = operation === '+' ? '+' : operation === '-' ? '−' : '×';
  const labelA = formatFracLabel(operands.a);
  const labelB = formatFracLabel(operands.b);

  return el('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '14px',
      padding: '12px',
      background: 'var(--bg)',
      borderRadius: 'var(--radius)',
      border: '1px dashed var(--line)',
      flexWrap: 'wrap',
    },
  },
    createMeasuringCup(labelA, operands.a.num, operands.a.den, '#ff8a5b'),
    el('div', { style: { fontSize: '1.6rem', fontWeight: '700', color: 'var(--soft)' } }, opSymbol),
    createMeasuringCup(labelB, operands.b.num, operands.b.den,
      operation === '×' ? '#5b9fbf' : '#7eb87e'),
    el('div', { style: { fontSize: '1.6rem', fontWeight: '700', color: 'var(--soft)' } }, '='),
    el('div', {
      style: {
        fontSize: '1.6rem',
        fontWeight: '700',
        color: 'var(--accent)',
        padding: '0 8px',
      },
    }, '?'),
  );
}

function renderCountVisual(problem) {
  const { operands, visual } = problem;
  const opSymbol = visual.op === '+' ? '+' : visual.op === '-' ? '−' : visual.op === '×' ? '×' : '÷';
  const countA = operands.a.num;
  const countB = operands.b.num;

  return el('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '14px',
      padding: '14px',
      background: 'var(--bg)',
      borderRadius: 'var(--radius)',
      border: '1px dashed var(--line)',
      flexWrap: 'wrap',
    },
  },
    createCountVisual(countA, visual.items),
    el('div', { style: { fontSize: '1.8rem', fontWeight: '700', color: 'var(--soft)' } }, opSymbol),
    visual.op === '÷'
      ? el('div', { style: { fontSize: '1.6rem', fontWeight: '700', color: 'var(--ink)' } }, `${countB} groups`)
      : createCountVisual(countB, visual.items),
    el('div', { style: { fontSize: '1.8rem', fontWeight: '700', color: 'var(--soft)' } }, '='),
    el('div', { style: { fontSize: '1.8rem', fontWeight: '700', color: 'var(--accent)' } }, '?'),
  );
}

function renderDecimalVisual(problem) {
  return el('div', {
    style: {
      padding: '14px',
      background: 'var(--bg)',
      borderRadius: 'var(--radius)',
      border: '1px dashed var(--line)',
      textAlign: 'center',
      fontSize: '0.9rem',
      color: 'var(--soft)',
    },
  },
    '💧 Use the equation below to calculate.',
  );
}

function formatFracLabel(frac) {
  if (frac.den === 1) return `${frac.num}`;
  return `${frac.num}/${frac.den}`;
}

export function createCatFoodScene(problem, catAvatar) {
  // Wraps cat avatar with a food bowl underneath, sized by cat
  const visual = createFoodVisual(problem);
  return el('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '8px',
    },
  },
    catAvatar,
    visual,
  );
}
