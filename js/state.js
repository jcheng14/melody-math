import { loadState, saveState, clearState } from './utils/storage.js';
import { CAT_SCENARIOS, ROCKET_SCENARIOS, pickRandomScenario, findScenarioById } from './scenarios.js';
import { NARRATIVES, pickNarrativeForScenario } from './narratives.js';

const DEFAULT_PROFILE_STATE = {
  buddy: '🦊',
  galleons: 0,
  dollarsEarned: 0,
  currentScenario: null,
  grade: null,
  topic: null,
  // Session state — resets each new session, keeps coins/dollars
  session: {
    scene: null,             // 'cat' | 'rocket'
    scenarioId: null,
    narrativeId: null,
    storyRead: false,
    startedAt: null,
    completedAt: null,
    problemsAttempted: 0,
    problemsCorrect: 0,
    currentStreak: 0,
    bestStreak: 0,
    launchesSuccessful: 0,
    launchesAttempted: 0,
    goalReached: false,
  },
  lastNarrativeCat: null,
  lastNarrativeRocket: null,
  // Cat state (mutates during session based on scenario)
  cat: {
    name: 'Whiskers',
    health: 100,
    happiness: 100,
    mealsServed: 0,
    sizeOffset: 0,
  },
  // Rocket state
  rocket: {
    missionNumber: 1,
    components: {
      fuel: { status: 'pending' },
      electricity: { status: 'pending' },
      cables: { status: 'pending' },
      payload: { status: 'pending' },
    },
    launchHistory: [],
    needsRepair: false,
  },
  difficulty: { current: 1, correctRun: 0, wrongRun: 0 },
  lastSessionDate: null,
  lastScenarioCat: null,
  lastScenarioRocket: null,
  totalSessions: 0,
};

const PROFILES = {
  melody: { name: 'Melody', icon: '🌸', defaultScenario: 'cat', defaultBuddy: '🐱' },
  max: { name: 'Max', icon: '🚀', defaultScenario: 'rocket', defaultBuddy: '🦊' },
};

const BUDDIES = ['🦊', '🐱', '🐰', '🐼', '🐨', '🦁', '🐯', '🦉', '🐲', '🐧', '🦄', '🐢', '🐶', '🦝', '🦋'];

const GALLEONS_PER_DOLLAR = 1000;
const POINTS_PER_CORRECT = { 1: 8, 2: 10, 3: 13, 4: 16, 5: 20 };

let currentProfile = null;
let state = null;
let listeners = [];
let saveTimer = null;

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function getPath(obj, path) {
  return path.split('.').reduce((o, k) => o?.[k], obj);
}

function setPath(obj, path, value) {
  const keys = path.split('.');
  let curr = obj;
  for (let i = 0; i < keys.length - 1; i++) curr = curr[keys[i]];
  curr[keys[keys.length - 1]] = value;
}

function ensureShape(loaded) {
  const merged = { ...deepClone(DEFAULT_PROFILE_STATE), ...loaded };
  if (!merged.cat) merged.cat = deepClone(DEFAULT_PROFILE_STATE.cat);
  if (!merged.rocket) merged.rocket = deepClone(DEFAULT_PROFILE_STATE.rocket);
  if (!merged.session) merged.session = deepClone(DEFAULT_PROFILE_STATE.session);
  if (!merged.difficulty) merged.difficulty = deepClone(DEFAULT_PROFILE_STATE.difficulty);
  return merged;
}

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const GameState = {
  getProfiles() { return PROFILES; },
  getBuddies() { return BUDDIES; },
  getCurrentProfile() { return currentProfile; },
  getProfileMeta() { return currentProfile ? PROFILES[currentProfile] : null; },

  setProfile(profileId) {
    if (!PROFILES[profileId]) return;
    currentProfile = profileId;
    localStorage.setItem('mathisfun_current_profile', profileId);

    const saved = loadState(`game_${profileId}`);
    state = saved ? ensureShape(saved) : ensureShape({});

    if (!saved) state.buddy = PROFILES[profileId].defaultBuddy;

    document.body.classList.remove('profile-melody', 'profile-max');
    document.body.classList.add(`profile-${profileId}`);

    this.notify();
  },

  loadLastProfile() {
    const last = localStorage.getItem('mathisfun_current_profile');
    if (last && PROFILES[last]) { this.setProfile(last); return true; }
    return false;
  },

  save() {
    if (!currentProfile) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => saveState(`game_${currentProfile}`, state), 300);
  },

  reset() {
    if (!currentProfile) return;
    state = ensureShape({});
    state.buddy = PROFILES[currentProfile].defaultBuddy;
    clearState(`game_${currentProfile}`);
    this.notify();
  },

  get(path) { return path ? getPath(state, path) : { ...state }; },

  set(path, value) {
    setPath(state, path, value);
    this.save();
    this.notify(path);
  },

  subscribe(callback) {
    listeners.push(callback);
    return () => { listeners = listeners.filter(l => l !== callback); };
  },

  notify(path) { listeners.forEach(fn => fn(path)); },

  // ----- Session / Scenario lifecycle -----

  needsNewSession(scene) {
    if (!state.session || !state.session.scene) return true;
    if (state.session.scene !== scene) return true;
    if (state.session.goalReached) return true;
    if (state.lastSessionDate !== todayStr()) return true;
    return false;
  },

  getCurrentScenario() {
    if (!state.session || !state.session.scenarioId) return null;
    const pool = state.session.scene === 'cat' ? CAT_SCENARIOS : ROCKET_SCENARIOS;
    return findScenarioById(pool, state.session.scenarioId);
  },

  getCurrentNarrative() {
    if (!state.session || !state.session.narrativeId) return null;
    const list = NARRATIVES[state.session.scenarioId];
    if (!list) return null;
    return list.find(n => n.id === state.session.narrativeId) || null;
  },

  markStoryRead() {
    state.session.storyRead = true;
    this.save();
  },

  shouldShowStory() {
    if (!state.session) return false;
    if (state.session.storyRead) return false;
    return !!state.session.narrativeId;
  },

  startNewSession(scene) {
    const pool = scene === 'cat' ? CAT_SCENARIOS : ROCKET_SCENARIOS;
    const lastKey = scene === 'cat' ? 'lastScenarioCat' : 'lastScenarioRocket';
    const lastNarrativeKey = scene === 'cat' ? 'lastNarrativeCat' : 'lastNarrativeRocket';
    const scenario = pickRandomScenario(pool, state[lastKey]);
    const narrative = pickNarrativeForScenario(scenario.id, state[lastNarrativeKey]);

    state.session = {
      scene,
      scenarioId: scenario.id,
      narrativeId: narrative ? narrative.id : null,
      storyRead: false,
      startedAt: Date.now(),
      completedAt: null,
      problemsAttempted: 0,
      problemsCorrect: 0,
      currentStreak: 0,
      bestStreak: 0,
      launchesSuccessful: 0,
      launchesAttempted: 0,
      goalReached: false,
    };

    state.lastSessionDate = todayStr();
    state[lastKey] = scenario.id;
    if (narrative) state[lastNarrativeKey] = narrative.id;
    state.totalSessions = (state.totalSessions || 0) + 1;
    state.difficulty = { current: 1, correctRun: 0, wrongRun: 0 };

    if (scene === 'cat') {
      state.cat = {
        ...state.cat,
        name: scenario.catName || state.cat.name,
        health: scenario.initialCat.health,
        happiness: scenario.initialCat.happiness,
        mealsServed: 0,
        sizeOffset: scenario.sizeOffset || 0,
      };
    } else {
      state.rocket = {
        ...state.rocket,
        missionNumber: (state.rocket.missionNumber || 1),
        components: {
          fuel: { status: 'pending' },
          electricity: { status: 'pending' },
          cables: { status: 'pending' },
          payload: { status: 'pending' },
        },
        needsRepair: scenario.id === 'recovery',
      };
    }

    this.save();
    this.notify();
    return scenario;
  },

  getSessionGoalProgress() {
    const scenario = this.getCurrentScenario();
    if (!scenario) return { current: 0, total: 1, pct: 0 };

    if (state.session.scene === 'cat') {
      const current = state.session.problemsCorrect;
      const total = scenario.goalProblems || 12;
      return { current, total, pct: Math.min(100, (current / total) * 100) };
    } else {
      const current = state.session.launchesSuccessful;
      const total = scenario.goalLaunches || 1;
      return { current, total, pct: Math.min(100, (current / total) * 100) };
    }
  },

  checkSessionComplete() {
    const scenario = this.getCurrentScenario();
    if (!scenario || state.session.goalReached) return false;

    if (state.session.scene === 'cat') {
      if (state.session.problemsCorrect >= (scenario.goalProblems || 12)) {
        state.session.goalReached = true;
        state.session.completedAt = Date.now();
        this.save();
        return true;
      }
    } else {
      if (state.session.launchesSuccessful >= (scenario.goalLaunches || 1)) {
        state.session.goalReached = true;
        state.session.completedAt = Date.now();
        this.save();
        return true;
      }
    }
    return false;
  },

  // ----- Cat -----

  getCatAppearance() {
    const { health, happiness } = state.cat;
    const avg = (health + happiness) / 2;
    if (avg > 70) return 'happy';
    if (avg > 40) return 'hungry';
    if (avg > 20) return 'sick';
    return 'critical';
  },

  getCatSizeScale() {
    const { health } = state.cat;
    const offset = state.cat.sizeOffset || 0;
    // Base 0.75-1.2 from health, plus scenario offset
    const base = 0.75 + (health / 100) * 0.45;
    return Math.max(0.45, Math.min(1.35, base + offset));
  },

  recordCatAnswer(correct) {
    state.session.problemsAttempted++;
    let earned = 0;
    if (correct) {
      state.session.problemsCorrect++;
      state.session.currentStreak++;
      state.session.bestStreak = Math.max(state.session.bestStreak, state.session.currentStreak);
      state.cat.health = Math.min(100, state.cat.health + 6);
      state.cat.happiness = Math.min(100, state.cat.happiness + 4);
      state.cat.mealsServed++;
      // Cat grows back toward normal size on correct answers
      if (state.cat.sizeOffset < 0) {
        state.cat.sizeOffset = Math.min(0, state.cat.sizeOffset + 0.025);
      }
      state.difficulty.correctRun++;
      state.difficulty.wrongRun = 0;
      earned = (POINTS_PER_CORRECT[state.difficulty.current] || 10) + Math.min(state.session.currentStreak, 5);
      state.galleons += earned;
      if (state.difficulty.correctRun >= 3) {
        state.difficulty.current = Math.min(5, state.difficulty.current + 1);
        state.difficulty.correctRun = 0;
      }
    } else {
      state.session.currentStreak = 0;
      state.cat.health = Math.max(0, state.cat.health - 12);
      state.cat.happiness = Math.max(0, state.cat.happiness - 8);
      state.difficulty.wrongRun++;
      state.difficulty.correctRun = 0;
      if (state.difficulty.wrongRun >= 2) {
        state.difficulty.current = Math.max(1, state.difficulty.current - 1);
        state.difficulty.wrongRun = 0;
      }
    }
    this.save();
    this.notify();
    return { correct, earned };
  },

  // ----- Rocket -----

  recordRocketAnswer(component, correct) {
    state.session.problemsAttempted++;
    state.rocket.components[component].status = correct ? 'correct' : 'failed';
    let earned = 0;
    if (correct) {
      state.session.problemsCorrect++;
      state.session.currentStreak++;
      state.session.bestStreak = Math.max(state.session.bestStreak, state.session.currentStreak);
      earned = (POINTS_PER_CORRECT[state.difficulty.current] || 10) + Math.min(state.session.currentStreak, 5);
      state.galleons += earned;
      state.difficulty.correctRun++;
      state.difficulty.wrongRun = 0;
      if (state.difficulty.correctRun >= 3) {
        state.difficulty.current = Math.min(5, state.difficulty.current + 1);
        state.difficulty.correctRun = 0;
      }
    } else {
      state.session.currentStreak = 0;
      state.difficulty.wrongRun++;
      state.difficulty.correctRun = 0;
      if (state.difficulty.wrongRun >= 2) {
        state.difficulty.current = Math.max(1, state.difficulty.current - 1);
        state.difficulty.wrongRun = 0;
      }
    }
    this.save();
    this.notify();
    return { correct, earned };
  },

  isRocketReady() {
    return Object.values(state.rocket.components).every(c => c.status !== 'pending');
  },

  isRocketSuccess() {
    return Object.values(state.rocket.components).every(c => c.status === 'correct');
  },

  getFailedComponents() {
    return Object.entries(state.rocket.components)
      .filter(([, c]) => c.status === 'failed')
      .map(([name]) => name);
  },

  resetRocketMission() {
    Object.keys(state.rocket.components).forEach(k => {
      state.rocket.components[k] = { status: 'pending' };
    });
    state.rocket.missionNumber++;
    state.rocket.needsRepair = false;
    this.save();
    this.notify();
  },

  recordLaunch(success) {
    state.session.launchesAttempted++;
    state.rocket.launchHistory.push({
      mission: state.rocket.missionNumber,
      success,
      timestamp: Date.now(),
    });
    let bonus = 0;
    if (success) {
      state.session.launchesSuccessful++;
      bonus = 30;
      state.galleons += bonus;
    } else {
      state.rocket.needsRepair = true;
    }
    this.save();
    return bonus;
  },

  earnGalleons(amount) {
    state.galleons += amount;
    this.save();
    this.notify('galleons');
    return amount;
  },

  redeemDollar() {
    if (state.galleons < GALLEONS_PER_DOLLAR) return false;
    state.galleons -= GALLEONS_PER_DOLLAR;
    state.dollarsEarned += 1;
    this.save();
    this.notify('galleons');
    return true;
  },

  canRedeem() { return state.galleons >= GALLEONS_PER_DOLLAR; },
};
