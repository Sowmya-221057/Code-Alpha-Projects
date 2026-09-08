const express = require("express");
const {
  createJob,
  getJobs,
  getJobById,
  getMyJobs,
  closeJob,
  deleteJob,
} = require("../controllers/jobController");
const protect = require("../middleware/authMiddleware");
const roleOnly = require("../middleware/roleMiddleware");

const router = express.Router();

// Employer can create a job
router.post("/", protect, roleOnly("employer"), createJob);
router.get("/", getJobs);
router.get("/employer/my-jobs", protect, roleOnly("employer"), getMyJobs);
router.patch("/:id/close", protect, roleOnly("employer"), closeJob);
router.delete("/:id", protect, roleOnly("employer"), deleteJob);
router.get("/:id", getJobById);

module.exports = router;
