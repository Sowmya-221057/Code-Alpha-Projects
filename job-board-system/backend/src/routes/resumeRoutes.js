const express = require("express");
const { uploadResume } = require("../controllers/resumeController");
const protect = require("../middleware/authMiddleware");
const roleOnly = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// Candidate can upload or update a resume
router.post(
  "/",
  protect,
  roleOnly("candidate"),
  upload.single("resume"),
  uploadResume,
);

module.exports = router;
