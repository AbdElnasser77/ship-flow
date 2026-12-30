const express = require("express");
const router = express.Router();

const usersController = require("./user.controller");

router.get("/", usersController.getAllUsers);

module.exports = router;
