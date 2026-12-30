const usersRepo = require("./user.repository");

function getAllUsers() {
  return usersRepo.findAll();
}

function createUser(user) {
  const checkExistingUser = usersRepo.findByEmail(user.email);

  if (checkExistingUser) {
    throw new Error("Email Already Exists");
  }

  return usersRepo.createUser(user);
}

function deleteUser(id) {
  const user = usersRepo.findById(id);

  if (!user) {
    return null;
  }

  if (user.role === "admin") {
    throw new Error("cannot delete admin");
  }

  return usersRepo.deleteUser(id);
}

module.exports = { getAllUsers, createUser, deleteUser };
