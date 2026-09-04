const Registration = require("../models/Registration");
const Event = require("../models/Event");

// Register user for an event
const registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;

    if (!eventId) {
      return res.status(400).json({
        message: "Event ID is required",
      });
    }

    // Find event
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    // Check available seats
    if (event.availableSeats <= 0) {
      return res.status(400).json({
        message: "No seats available",
      });
    }

    // Check duplicate registration
    const existingRegistration = await Registration.findOne({
      user: req.user.userId,
      event: eventId,
    });

    if (existingRegistration) {
      return res.status(409).json({
        message: "You are already registered for this event",
      });
    }

    // Create registration
    const registration = await Registration.create({
      user: req.user.userId,
      event: eventId,
    });

    // Decrease available seats
    event.availableSeats -= 1;
    await event.save();

    res.status(201).json({
      message: "Registered for event successfully",
      registration,
    });
  } catch (error) {
    res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};
// Get my registrations
const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({
      user: req.user.userId,
    })
      .populate("event")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Registrations fetched successfully",
      registrations,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch registrations",
      error: error.message,
    });
  }
};
// Cancel registration
const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findOne({
      _id: req.params.id,
      user: req.user.userId,
    });

    if (!registration) {
      return res.status(404).json({
        message: "Registration not found",
      });
    }

    // Increase available seats
    const event = await Event.findById(registration.event);

    if (event) {
      event.availableSeats += 1;
      await event.save();
    }

    // Delete registration
    await Registration.findByIdAndDelete(registration._id);

    res.status(200).json({
      message: "Registration cancelled successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to cancel registration",
      error: error.message,
    });
  }
};
const getEventRegistrations = async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    if (event.organizer.toString() !== req.user.userId) {
      return res.status(403).json({
        message: "You can view registrations only for your own events",
      });
    }

    const registrations = await Registration.find({
      event: req.params.eventId,
    })
      .populate("user", "name email")
      .populate("event", "title date location");

    res.status(200).json({
      message: "Event registrations fetched successfully",
      registrations,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch event registrations",
      error: error.message,
    });
  }
};
module.exports = {
  registerForEvent,
  getMyRegistrations,
  cancelRegistration,
  getEventRegistrations,
};
