const usersService = require("./user.service");

function getAllUsers(req, res) {
  try {
    const users = usersService.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
  }
}

module.exports = { getAllUsers };
