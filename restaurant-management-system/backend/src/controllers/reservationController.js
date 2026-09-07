const Reservation = require("../models/Reservation");
const Table = require("../models/Table");

// Create reservation
const createReservation = async (req, res) => {
  try {
    const { table, reservationDate, guests } = req.body;

    // Check table exists
    const selectedTable = await Table.findById(table);

    if (!selectedTable) {
      return res.status(404).json({
        message: "Table not found",
      });
    }

    // Check table capacity
    if (guests > selectedTable.capacity) {
      return res.status(400).json({
        message: "Number of guests exceeds table capacity",
      });
    }

    // Check existing reservation
    const existingReservation = await Reservation.findOne({
      table,
      reservationDate: new Date(reservationDate),
      status: "confirmed",
    });

    if (existingReservation) {
      return res.status(400).json({
        message: "Table is already reserved for this time",
      });
    }

    const reservation = await Reservation.create({
      user: req.user.id,
      table,
      reservationDate,
      guests,
    });

    res.status(201).json({
      message: "Table reserved successfully",
      reservation,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create reservation",
      error: error.message,
    });
  }
};

// Get user's reservations
const getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({
      user: req.user.id,
    })
      .populate("table")
      .sort({ reservationDate: 1 });

    res.status(200).json({
      message: "Reservations fetched successfully",
      reservations,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch reservations",
      error: error.message,
    });
  }
};

// Cancel reservation
const cancelReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!reservation) {
      return res.status(404).json({
        message: "Reservation not found",
      });
    }

    if (reservation.status === "cancelled") {
      return res.status(400).json({
        message: "Reservation is already cancelled",
      });
    }

    reservation.status = "cancelled";

    await reservation.save();

    res.status(200).json({
      message: "Reservation cancelled successfully",
      reservation,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to cancel reservation",
      error: error.message,
    });
  }
};

module.exports = {
  createReservation,
  getMyReservations,
  cancelReservation,
};
