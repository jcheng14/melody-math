import { el } from '../utils/dom.js';
import { GameState } from '../state.js';
import { navigate } from '../app.js';
import { TOPICS_BY_GRADE } from '../math/generator.js';

export function renderTopicSelect() {
  const scenario = GameState.get('currentScenario');
  const grade = GameState.get('grade');
  const gameScreen = scenario === 'cat' ? 'cat-game' : 'rocket-game';
  const topics = TOPICS_BY_GRADE[grade] || TOPICS_BY_GRADE[4];

  return el('div', { className: 'screen screen-center text-center' },
    el('div', { className: 'container' },
      el('button', {
        className: 'btn btn-ghost',
        style: { alignSelf: 'flex-start', marginBottom: '16px' },
        onClick: () => navigate('grade-select'),
      }, '← Back'),

      el('h1', { className: 'title mb-md' }, 'Choose a Topic'),
      el('p', { className: 'subtitle mb-lg' }, `Grade ${grade} topics`),

      el('div', {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          maxWidth: '440px',
          margin: '0 auto',
        },
      },
        ...topics.map(topic =>
          el('div', {
            className: 'card card-interactive',
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '18px',
            },
            onClick: () => {
              GameState.set('topic', topic.id);
              GameState.set('difficulty.current', 1);
              GameState.set('difficulty.correctRun', 0);
              GameState.set('difficulty.wrongRun', 0);
              navigate(gameScreen);
            },
          },
            el('div', { style: { fontSize: '2rem' } }, topic.icon),
            el('div', { style: { textAlign: 'left', flex: '1' } },
              el('div', { style: { fontWeight: '600', marginBottom: '4px' } }, topic.name),
              el('div', { style: { fontSize: '0.85rem', color: 'var(--soft)' } }, topic.description),
            ),
          ),
        ),
      ),
    ),
  );
}
