const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const {
  registerLimiter,
  loginLimiter,
} = require("../middleware/rateLimitingMiddleware");
const { verifyToken } = require("../middleware/authMiddleware");
const {
  validateRegister,
  validateLogin,
} = require("../middleware/validateRequest");
const passport = require("../config/passport.config");

router.post("/login", authController.loginUser);
router.post("/register", authController.registerUser);
router.post("/refresh-token", authController.refreshToken);
router.post("/forgot-password", authController.requestPasswordReset);
router.post("/reset-password", authController.resetPassword);

// OAuth routes
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: `${process.env.CLIENT_URL}/auth?error=google_auth_failed`,
    session: false,
  }),
  authController.googleOAuthCallback
);

router.get(
  "/facebook",
  passport.authenticate("facebook", {
    scope: ["email"],
  })
);

router.get(
  "/facebook/callback",
  passport.authenticate("facebook", {
    failureRedirect: `${process.env.CLIENT_URL}/auth?error=facebook_auth_failed`,
    session: false,
  }),
  authController.facebookCallback
);

router.use(verifyToken);
router.get("/profile", authController.getProfile);
router.post("/change-password", authController.changePassword);
router.post("/logout", authController.logout);

module.exports = router;
