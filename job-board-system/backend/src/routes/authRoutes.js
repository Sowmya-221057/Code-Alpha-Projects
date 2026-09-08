const express = require("express");

const {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
  getCurrentUser,
} = require("../controllers/authController");
const protect = require("../middleware/authMiddleware");
const { authLimiter } = require("../middleware/rateLimitMiddleware");

const router = express.Router();
router.get("/me", protect, getCurrentUser);
router.post("/register", authLimiter, registerUser);

router.post("/login", authLimiter, loginUser);
router.post("/refresh", authLimiter, refreshAccessToken);

router.post("/logout", logoutUser);

module.exports = router;
