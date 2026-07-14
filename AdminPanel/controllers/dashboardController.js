const User = require("../models/User.js");
const bcrypt = require("bcrypt");
const passport = require("../config/passport");

// Store Cookie / Retrieve Cookie - name of the "remember me" cookie
const REMEMBER_COOKIE = "rememberedEmail";

// Cookie Restriction - keep the cookie safe and give it a fixed lifetime
const REMEMBER_COOKIE_OPTIONS = {
  maxAge: 1000 * 60 * 60 * 24 * 30, // cookie lives for 30 days
  httpOnly: true, // not readable from client-side JavaScript
  sameSite: "lax", // only sent on same-site requests / normal navigation
};

const dashboardController = {
  index: (req, res) => {
    res.render("dashboard", { activePage: "dashboard" });
  },
  tables: (req, res) => {
    res.render("tables", { activePage: "tables" });
  },
  forms: (req, res) => {
    res.render("forms", { activePage: "forms" });
  },

  // Retrieve Cookie - if the user was remembered on a past visit, prefill their email
  login: (req, res) => {
    const rememberedEmail = req.cookies[REMEMBER_COOKIE] || "";
    res.render("login", {
      activePage: "login",
      error: null,
      rememberedEmail,
    });
  },

  signup: (req, res) => {
    res.render("signup", { activePage: "signup", error: null });
  },

  signupSubmit: async (req, res) => {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.render("signup", {
          activePage: "signup",
          error: "Please fill in all fields.",
        });
      }

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.render("signup", {
          activePage: "signup",
          error: "An account with this email already exists.",
        });
      }

      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);
      await User.create({
        email: email,
        name: name,
        password: hashedPassword,
      });
      res.redirect("/login");
    } catch (err) {
      console.log("Signup Error:", err);
      res.render("signup", {
        activePage: "signup",
        error: "Something went wrong. Please try again.",
      });
    }
  },

  // Passport Login - authenticate against the Local Strategy defined in config/passport.js
  loginSubmit: (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {
      const rememberedEmail = req.cookies[REMEMBER_COOKIE] || "";

      if (err) {
        console.log("Login Error:", err);
        return res.render("login", {
          activePage: "login",
          error: "Something went wrong. Please try again.",
          rememberedEmail,
        });
      }

      if (!user) {
        return res.render("login", {
          activePage: "login",
          error: info && info.message ? info.message : "Invalid email or password.",
          rememberedEmail,
        });
      }

      req.logIn(user, (err) => {
        if (err) {
          console.log("Session Error:", err);
          return res.render("login", {
            activePage: "login",
            error: "Something went wrong. Please try again.",
            rememberedEmail,
          });
        }

        // Store Cookie / Cookie Restriction - remember the email only if the user asked for it
        if (req.body.remember) {
          res.cookie(REMEMBER_COOKIE, user.email, REMEMBER_COOKIE_OPTIONS);
        } else {
          res.clearCookie(REMEMBER_COOKIE);
        }

        return res.redirect("/");
      });
    })(req, res, next);
  },

  logout: (req, res) => {
    req.logout((err) => {
      if (err) console.log("Logout Error:", err);
      req.session.destroy(() => {
        res.redirect("/login");
      });
    });
  },
};

module.exports = dashboardController;
