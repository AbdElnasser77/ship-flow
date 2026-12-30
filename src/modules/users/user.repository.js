const fs = require("node:fs");
const path = require("node:path");

const USERS_FILE = path.resolve(__dirname, "./users.json");

function findAll() {
  const users = fs.readFileSync(USERS_FILE, "utf8");
  return JSON.parse(users);
}

function findById(id) {
  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));

  return users.find((x) => x.id === String(id));
}

function findByEmail(email) {
  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));

  return users.find((e) => e.email === String(email));
}

function createUser(user) {
  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
  const newUsers = [...users, user];

  fs.writeFileSync(USERS_FILE, JSON.stringify(newUsers));
  return user;
}

function deleteUser(id) {
  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));

  const index = users.findIndex((x) => x.id === String(id));

  if (index === -1) {
    return null;
  }

  const [deletedUser] = users.splice(index, 1);

  fs.writeFileSync(USERS_FILE, JSON.stringify(users));

  return deletedUser;
}

module.exports = { findAll, createUser, deleteUser, findById, findByEmail };
