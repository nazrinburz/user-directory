// js/storage.js
export const KEYS = { users: "ud-users", favs: "ud-favs", postsKey: (userId) => `ud-posts-${userId}`};
const MAX_AGE = 10 * 60 * 1000; // 10 minutes in ms

export function load(key, fallback) {
try {
const text = localStorage.getItem(key); // null if missing
return text === null ? fallback : JSON.parse(text);
} catch { // broken JSON text
return fallback;
}
}

export function save(key, value) {
localStorage.setItem(key, JSON.stringify(value));
}

export function saveCache(key, data) {
save(key, { time: Date.now(), data }); // remember when
}

export function loadCache(key) {
const cache = load(key, null);
if (!cache || Date.now() - cache.time > MAX_AGE) return null; // too old
return cache.data;
}

// save(KEYS.favs, [1, 3]); load(KEYS.favs, []) -> [1, 3]
// load("missing", []) -> [] load("bad-json", []) -> []