const express = require("express");

const {
  registerUser,
  registerAdmin,
  verifyEmail,
  loginUser,
  forgotPassword,
  resetPassword,
  logoutUser,
  refreshAccessToken,
} = require("../controllers/authController");
const { authLimiter } = require("../middleware/rateLimitMiddleware");
const router = express.Router();

router.post("/register", authLimiter, registerUser);
router.post("/admin-register", authLimiter, registerAdmin);
router.get("/verify-email", authLimiter, verifyEmail);

router.post("/login", authLimiter, loginUser);
router.post("/forgot-password", authLimiter, forgotPassword);
router.post("/reset-password", authLimiter, resetPassword);

router.post("/logout", logoutUser);
router.post("/refresh", refreshAccessToken);

module.exports = router;
