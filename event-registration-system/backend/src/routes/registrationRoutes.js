const express = require("express");

const {
  registerForEvent,
  getMyRegistrations,
  cancelRegistration,
  getEventRegistrations,
} = require("../controllers/registrationController");

const protect = require("../middleware/authMiddleware");
const organizerOnly = require("../middleware/roleMiddleware");
const router = express.Router();

router.post("/", protect, registerForEvent);

router.get("/my", protect, getMyRegistrations);
router.delete("/:id", protect, cancelRegistration);
router.get("/event/:eventId", protect, organizerOnly, getEventRegistrations);

module.exports = router;
