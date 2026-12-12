// js/ui.js
const list = document.getElementById("list");
const msg = document.getElementById("msg");

export function showMessage(text, isError = false) {
  msg.textContent = text;
  msg.style.color = isError ? "crimson" : "gray";
}

export function renderUsers(users, favs, openUserId, posts) {
  list.innerHTML = ""; // clear old items
  if (users.length === 0) return showMessage("No users found");
  showMessage(`${users.length} users`);

  for (const u of users) {
    const li = document.createElement("li");
    li.dataset.id = u.id; // <li data-id="3">

    const btn = document.createElement("button");
    btn.className = "fav";
    btn.textContent = favs.includes(u.id) ? "★" : "☆";

    const nameSpan = document.createElement("span");
    nameSpan.className = "user-name";
    nameSpan.textContent = u.name;

    const info = document.createElement("span");
    info.textContent = ` - ${u.email} (${u.city})`; // safe text

    li.append(btn, nameSpan, info);

    if (openUserId === u.id) {
      const postsList = document.createElement("ul");
      if (!posts) {
        const item = document.createElement("li");
        item.textContent = "Loading posts...";
        postsList.append(item);
      } else {
        for (const p of posts) {
          const item = document.createElement("li");
          item.textContent = p.title;
          postsList.append(item);
        }
      }
      li.append(postsList);
    }

    list.append(li);
  }
}