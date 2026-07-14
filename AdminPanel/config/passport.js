const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcrypt");
const User = require("../models/User");

// Passport Local Strategy - authenticate using email + password
passport.use(
  new LocalStrategy({ usernameField: "email" }, async (email, password, done) => {
    try {
      const user = await User.findOne({ email });

      if (!user) {
        return done(null, false, { message: "No account found with this email." });
      }

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return done(null, false, { message: "Incorrect password. Please try again." });
      }

      return done(null, user);
    } catch (err) {
      return done(err);
    }
  })
);

// Serialize User - store only the user id in the session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize User - fetch the full user from the id stored in session
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

module.exports = passport;
