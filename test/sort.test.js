import { test } from "node:test";
import assert from "node:assert/strict";
import { sortUsers } from "../js/filter.js";

const users = [
  { id: 1, name: "Leanne Graham", city: "Gwenborough" },
  { id: 2, name: "Ervin Howell", city: "Wisokyburgh" },
  { id: 3, name: "Clementine Bauch", city: "McKenziehaven" },
];

test("sorts users by name A-Z", () => {
  const result = sortUsers(users, "name");
  assert.deepEqual(result.map((u) => u.id), [3, 2, 1]);
});

test("sorts users by city A-Z", () => {
  const result = sortUsers(users, "city");
  assert.deepEqual(result.map((u) => u.id), [1, 3, 2]);
});
