import { GameState } from '../state.js';
import { navigate } from '../app.js';
import { renderStoryReader } from '../components/story-reader.js';

export function renderStoryScreen() {
  const scene = GameState.get('session.scene');
  const scenario = GameState.getCurrentScenario();
  const narrative = GameState.getCurrentNarrative();

  if (!scene || !scenario || !narrative) {
    setTimeout(() => navigate(scene === 'rocket' ? 'rocket-game' : 'cat-game'), 0);
    return renderStoryReader(
      { title: '', passage: '', vocab: {} },
      scenario || { icon: '⏳', goalProblems: 0, goalLaunches: 0 },
      scene || 'cat',
      () => {},
    );
  }

  return renderStoryReader(narrative, scenario, scene, () => {
    GameState.markStoryRead();
    navigate(scene === 'cat' ? 'cat-game' : 'rocket-game');
  });
}
