const express = require("express");
const {
  registerUser,
  registerOrganizer,
  verifyEmail,
  loginUser,
  forgotPassword,
  resetPassword,
  refreshAccessToken,
  logoutUser,
} = require("../controllers/authController");
const {
  authLimiter,
  emailLimiter,
} = require("../middleware/rateLimitMiddleware");
const router = express.Router();

router.post("/register", emailLimiter, registerUser);
router.post("/organizer/register", emailLimiter, registerOrganizer);
router.get("/verify-email/:token", verifyEmail);
router.post("/login", authLimiter, loginUser);
router.post("/forgot-password", emailLimiter, forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.post("/refresh-token", refreshAccessToken);
router.post("/logout", logoutUser);
module.exports = router;
