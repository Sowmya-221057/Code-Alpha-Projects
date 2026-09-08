const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const RefreshToken = require("../models/RefreshToken");

// Create access token
const generateAccessToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    },
  );
};

// Create refresh token
const generateRefreshToken = async (user) => {
  const token = crypto.randomBytes(40).toString("hex");

  await RefreshToken.create({
    user: user._id,
    token,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  return token;
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
};
