import { el } from '../utils/dom.js';
import { GameState } from '../state.js';
import { navigate } from '../app.js';

const GRADES = [
  { n: 2, label: '2nd', topics: 'Add & subtract within 100' },
  { n: 3, label: '3rd', topics: 'Multiplication & division facts' },
  { n: 4, label: '4th', topics: 'Multi-digit math, intro to fractions' },
  { n: 5, label: '5th', topics: 'Fractions, decimals, mixed numbers' },
  { n: 6, label: '6th', topics: 'Percentages, ratios, decimal ops' },
];

export function renderGradeSelect() {
  const scenario = GameState.get('currentScenario');
  const icon = scenario === 'cat' ? '🐱' : '🚀';

  return el('div', { className: 'screen screen-center text-center' },
    el('div', { className: 'container' },
      el('button', {
        className: 'btn btn-ghost',
        style: { alignSelf: 'flex-start', marginBottom: '16px' },
        onClick: () => navigate('home'),
      }, '← Back'),

      el('div', { style: { fontSize: '2.6rem', marginBottom: '8px' } }, icon),
      el('h1', { className: 'title mb-md' }, 'Pick Your Grade'),
      el('p', { className: 'subtitle mb-lg' }, 'Choose the math level to practice'),

      el('div', {
        style: {
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '14px',
          maxWidth: '760px',
          margin: '24px auto 0',
        },
      },
        ...GRADES.map(g => createGradeCard(g)),
      ),
    ),
  );
}

function createGradeCard({ n, label, topics }) {
  return el('div', {
    className: 'card card-interactive',
    style: { textAlign: 'center', padding: '20px 16px' },
    onClick: () => {
      GameState.set('grade', n);
      navigate('topic-select');
    },
  },
    el('div', {
      style: {
        fontSize: '2.4rem',
        fontWeight: '800',
        color: 'var(--accent)',
        marginBottom: '6px',
        lineHeight: '1',
      },
    }, label),
    el('h3', { style: { marginBottom: '6px', fontSize: '1.05rem' } }, `Grade ${n}`),
    el('p', { style: { fontSize: '0.78rem', color: 'var(--soft)', lineHeight: '1.35' } }, topics),
  );
}
