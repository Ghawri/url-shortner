const mongoose = require("mongoose");
const user = require("../models/users");
const { v4: uuidv4 } = require("uuid");
const { setUser, getUser } = require("../services/auth");

async function HandleUser(req, res) {
  const { name, email, password } = req.body;
  await user.create({
    name,
    email,
    password,
  });

  res.render("home");
}

async function HandleUserLogin(req, res) {
  const { email, password } = req.body;
  console.log("login attempt", email, password);
  const userfound = await user.findOne({
    email,
    password,
  });
  if (!userfound) {
    return res.render("login", { error: "login and password not correct" });
  }

  const sessionId = uuidv4();
  setUser(sessionId, userfound);
  res.cookie("uid", sessionId);

  return res.redirect("/");
}

module.exports = { HandleUser, HandleUserLogin };
