const express = require("express");
const {
  applyForJob,
  getEmployerApplications,
  updateApplicationStatus,
  getMyApplications,
} = require("../controllers/applicationController");
const protect = require("../middleware/authMiddleware");
const roleOnly = require("../middleware/roleMiddleware");

const router = express.Router();

// Candidate can apply for a job
router.post("/", protect, roleOnly("candidate"), applyForJob);
router.get("/employer", protect, roleOnly("employer"), getEmployerApplications);
// Employer can update application status
router.patch(
  "/:id/status",
  protect,
  roleOnly("employer"),
  updateApplicationStatus,
);
// Candidate can track their applications
router.get("/my", protect, roleOnly("candidate"), getMyApplications);
module.exports = router;
