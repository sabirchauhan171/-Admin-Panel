// SetAuthenticated Middleware - Protect Routes
// passport adds req.isAuthenticated() once passport.session() is set up in app.js
const authMiddleware = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect("/login");
};

module.exports = authMiddleware;
