const express = require("express");
const app = express();

const usersRouter = require("./modules/users/user.routes.js");
const usersRepo = require("./modules/users/user.repository.js");
const userController = require("./modules/users/user.controller.js");

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    message: "server is up and running",
  });
});

app.use("/users", usersRouter);

module.exports = app;
