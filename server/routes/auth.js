
const express = require("express");
const bcrypt = require("bcryptjs");
const passport = require("passport");
const User = require("../models/user");

const router = express.Router();

// Register page
router.get("/register", (req, res) => {
  res.render("pages/register", {
    errors: [],
    username: "",
    email: "",
    password: "",
    password2: ""
  });
});

// Register user
router.post("/register", async (req, res) => {
  const { username, email, password, password2 } = req.body;
  let errors = [];

  if (!username || !email || !password || !password2) {
    errors.push({ msg: "Please fill all fields" });
  }
  if (password !== password2) {
    errors.push({ msg: "Passwords do not match" });
  }
  if (password.length < 6) {
    errors.push({ msg: "Password should be at least 6 characters" });
  }

  if (errors.length > 0) {
    return res.render("pages/register", { errors, username, email, password, password2 });
  }

  try {
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      errors.push({ msg: "Username or email already exists" });
      return res.render("pages/register", { errors, username, email, password, password2 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    req.login(newUser, (err) => {
      if (err) throw err;
      req.flash("success_msg", "You are now registered and logged in");
      return res.redirect("/");
    });
  } catch (err) {
    console.error("❌ Error during registration:", err.message);
    res.status(500).send("Server Error");
  }
});

// Login page
router.get("/login", (req, res) => {
  res.render("pages/login");
});

// Login handle
router.post("/login", (req, res, next) => {
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login",
    failureFlash: true
  })(req, res, next);
});

// Logout
router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.flash("success_msg", "You are logged out");
    res.redirect("/login");
  });
});

module.exports = router;

