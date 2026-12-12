// js/main.js (part 1)
import { getUsers } from "./api.js";
import { getPosts } from "./posts.js";
import { KEYS, load, save, saveCache, loadCache } from "./storage.js";
import { renderUsers, showMessage } from "./ui.js";
const state = {
    users: [],
    favs: load(KEYS.favs, []), // back after a reload
    search: "",
    favOnly: false,
    sortBy: "name",
    openUserId: null,
    posts: null,
};

function visibleUsers() { // state -> what to show
    return state.users
    .filter((u) => u.name.toLowerCase().includes(state.search))
    .filter((u) => !state.favOnly || state.favs.includes(u.id))
    .sort((a, b) => a[state.sortBy].localeCompare(b[state.sortBy]));
}
const render = () => renderUsers(visibleUsers(), state.favs, state.openUserId, state.posts);

document.getElementById("search").addEventListener("input", (e) => {
    state.search = e.target.value.trim().toLowerCase();
    render();
});
document.getElementById("sort").addEventListener("change", (e) => {
  state.sortBy = e.target.value;
  render();
});
document.getElementById("favOnly").addEventListener("change", (e) => {
    state.favOnly = e.target.checked;
    render();
});

async function handleUserClick(userId) {
  if (state.openUserId === userId) {
    state.openUserId = null;
    state.posts = null;
    render();
    return;
  }

  state.openUserId = userId;
  const key = KEYS.postsKey(userId);
  const cached = loadCache(key);

  if (cached) {
    state.posts = cached;
    render();
    return;
  }

  state.posts = null;
  render();

  try {
    const posts = await getPosts(userId);
    saveCache(key, posts);
    if (state.openUserId === userId) {
      state.posts = posts;
      render();
    }
  } catch (err) {
    showMessage(err.message, true);
  }
}

document.getElementById("list").addEventListener("click", (e) => {
  const li = e.target.closest("li[data-id]");
  if (!li) return;
  const id = Number(li.dataset.id); // "3" -> 3

  if (e.target.matches(".fav")) { // only star buttons
    state.favs = state.favs.includes(id)
      ? state.favs.filter((f) => f !== id) // remove
      : [...state.favs, id]; // add
    save(KEYS.favs, state.favs);
    render();
  } else if (e.target.matches(".user-name")) {
    handleUserClick(id);
  }
});

// js/main.js (part 2)
const refreshBtn = document.getElementById("refresh");

async function loadUsers(force = false) {
    const cached = force ? null : loadCache(KEYS.users);
    if (cached) { // no network needed
    state.users = cached;
    render();
    showMessage(`${cached.length} users (from cache)`);
    return;
    }
    showMessage("Loading...");
    refreshBtn.disabled = true; // no double requests
    try {
        state.users = await getUsers(); // may throw
        saveCache(KEYS.users, state.users);
        render();
    } catch (err) {
        showMessage(err.message, true); // offline, 404...
    } finally {
        refreshBtn.disabled = false; // always runs
    }
    }

refreshBtn.addEventListener("click", () => loadUsers(true)); // fresh data
loadUsers(); // start the app

// 1st visit: Loading... -> 10 users
// reload: 10 users (from cache)
// offline + Refresh: Failed to fetch (in red)



// Reflection Question - Why should ui.js not call fetch or localStorage directly?

// Each module should only have one responsibility. Namely, ui.js is just for updating the DOM with whatever data it gets.
// Keeping fetch in api.js/posts.js and localStorage in storage.js keeps the code clean and easy to test or change later without breaking the UI.