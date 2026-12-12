// js/api.js
const API = "https://jsonplaceholder.typicode.com";

export async function getUsers() {
const res = await fetch(`${API}/users`); // GET request
if (!res.ok) {
throw new Error(`Could not load users (HTTP ${res.status})`);
}
const data = await res.json(); // array of 10 users
return data.map((u) => ({ // keep what we need
id: u.id,
name: u.name,
email: u.email,
city: u.address.city, // nested object
}));
}

// usage in main.js:
// const users = await getUsers();
// users[0] -> { id: 1, name: "Leanne Graham",
// email: "Sincere@april.biz", city: "Gwenborough" }
// wrong URL -> Error: Could not load users (HTTP 404)