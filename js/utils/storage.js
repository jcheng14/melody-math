const PREFIX = 'mathisfun_';
const VERSION = 1;

export function loadState(key) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data._version !== VERSION) return null;
    return data;
  } catch {
    return null;
  }
}

export function saveState(key, data) {
  try {
    data._version = VERSION;
    localStorage.setItem(PREFIX + key, JSON.stringify(data));
  } catch {
    // storage full or unavailable
  }
}

export function clearState(key) {
  localStorage.removeItem(PREFIX + key);
}

export function clearAll() {
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k.startsWith(PREFIX)) keys.push(k);
  }
  keys.forEach(k => localStorage.removeItem(k));
}
