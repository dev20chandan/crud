const express = require("express");
const { userAuth, login } = require("../controllers/userAuthControler");

const userAuthRoute = express.Router();

userAuthRoute.post("/", userAuth);
userAuthRoute.post("/login", login);

module.exports = userAuthRoute;
