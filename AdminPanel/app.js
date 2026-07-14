const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const passport = require("./config/passport");

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// Cookie Introduction - lets us read cookies sent by the browser via req.cookies
app.use(cookieParser());

// Express Session Setup - store session data server-side, session id kept in a cookie
app.use(
  session({
    secret: "nimbus-ops-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    },
  })
);

// Passport Login - initialize passport and hook it into the session
app.use(passport.initialize());
app.use(passport.session());

const dashboardRoutes = require("./routes/dashboardRoutes");
app.use("/", dashboardRoutes);

mongoose
  .connect("mongodb://localhost:27017/adminpanel")
  .then(() => {
    console.log("Mongo DB Connected successfully");
  })
  .catch((err) => {
    console.log("Error:", err);
  });

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log("http://localhost:8000");
});
