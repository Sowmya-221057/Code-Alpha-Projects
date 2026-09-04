const express = require("express");

const {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");

const protect = require("../middleware/authMiddleware");
const organizerOnly = require("../middleware/roleMiddleware");
const validateEvent = require("../middleware/eventValidation");
const router = express.Router();

router.get("/", getAllEvents);
router.get("/:id", getEventById);

router.post("/", protect, organizerOnly, validateEvent, createEvent);

router.put("/:id", protect, organizerOnly, validateEvent, updateEvent);
router.delete("/:id", protect, organizerOnly, deleteEvent);
module.exports = router;
