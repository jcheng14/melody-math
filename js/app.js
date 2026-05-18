import { GameState } from './state.js';
import { clearElement } from './utils/dom.js';
import { renderProfileSelect } from './screens/profile-select.js';
import { renderHome } from './screens/home.js';
import { renderGradeSelect } from './screens/grade-select.js';
import { renderTopicSelect } from './screens/topic-select.js';
import { renderCatGame } from './screens/cat-game.js';
import { renderRocketGame } from './screens/rocket-game.js';
import { renderResults } from './screens/results.js';
import { renderStoryScreen } from './screens/story.js';

const routes = {
  'profile-select': renderProfileSelect,
  'home': renderHome,
  'grade-select': renderGradeSelect,
  'topic-select': renderTopicSelect,
  'story': renderStoryScreen,
  'cat-game': renderCatGame,
  'rocket-game': renderRocketGame,
  'results': renderResults,
};

let currentScreen = null;

export function navigate(screen) {
  const app = document.getElementById('app');

  if (screen !== 'profile-select' && !GameState.getCurrentProfile()) {
    screen = 'profile-select';
  }

  if (currentScreen) {
    currentScreen.classList.add('screen-exit');
    const old = currentScreen;
    setTimeout(() => {
      if (old.parentNode) old.parentNode.removeChild(old);
    }, 250);
  }

  window.location.hash = screen;

  const renderFn = routes[screen];
  if (!renderFn) {
    navigate('home');
    return;
  }

  setTimeout(() => {
    clearElement(app);
    currentScreen = renderFn();
    app.appendChild(currentScreen);
  }, currentScreen ? 260 : 0);
}

function init() {
  const hasProfile = GameState.loadLastProfile();

  const hash = window.location.hash.slice(1);
  let screen;
  if (!hasProfile) {
    screen = 'profile-select';
  } else {
    screen = routes[hash] ? hash : 'home';
  }
  navigate(screen);

  window.addEventListener('hashchange', () => {
    const newHash = window.location.hash.slice(1);
    if (routes[newHash]) navigate(newHash);
  });
}

document.addEventListener('DOMContentLoaded', init);
