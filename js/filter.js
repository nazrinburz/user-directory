// pure function: no DOM, no fetch, no localStorage
export function filterUsers(users, options = {}) {
  const { search = "", favOnly = false, favs = [] } = options;
  if (!Array.isArray(users)) {
    throw new TypeError("users must be an array");
  }
  const q = search.trim().toLowerCase();
  return users
    .filter((u) => u.name.toLowerCase().includes(q))
    .filter((u) => !favOnly || favs.includes(u.id));
}

// sort by "name" or "city", A-Z (makes a copy, does not change users)
export function sortUsers(users, sortBy = "name") {
  return [...users].sort((a, b) => a[sortBy].localeCompare(b[sortBy]));
}
