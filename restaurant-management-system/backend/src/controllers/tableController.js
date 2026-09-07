const Table = require("../models/Table");

// Get all tables
const getTables = async (req, res) => {
  try {
    const tables = await Table.find();

    res.status(200).json({
      message: "Tables fetched successfully",
      tables,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch tables",
      error: error.message,
    });
  }
};

// Get one table
const getTableById = async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);

    if (!table) {
      return res.status(404).json({
        message: "Table not found",
      });
    }

    res.status(200).json({
      message: "Table fetched successfully",
      table,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch table",
      error: error.message,
    });
  }
};

// Create table
const createTable = async (req, res) => {
  try {
    const { tableNumber, capacity } = req.body;

    const existingTable = await Table.findOne({ tableNumber });

    if (existingTable) {
      return res.status(400).json({
        message: "Table number already exists",
      });
    }

    const table = await Table.create({
      tableNumber,
      capacity,
    });

    res.status(201).json({
      message: "Table created successfully",
      table,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create table",
      error: error.message,
    });
  }
};

// Update table
const updateTable = async (req, res) => {
  try {
    const { capacity, status } = req.body;

    const table = await Table.findByIdAndUpdate(
      req.params.id,
      {
        capacity,
        status,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!table) {
      return res.status(404).json({
        message: "Table not found",
      });
    }

    res.status(200).json({
      message: "Table updated successfully",
      table,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update table",
      error: error.message,
    });
  }
};

// Delete table
const deleteTable = async (req, res) => {
  try {
    const table = await Table.findByIdAndDelete(req.params.id);

    if (!table) {
      return res.status(404).json({
        message: "Table not found",
      });
    }

    res.status(200).json({
      message: "Table deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete table",
      error: error.message,
    });
  }
};
const Reservation = require("../models/Reservation");

const getAvailableTables = async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({
        message: "Date and time are required",
      });
    }

    const reservations = await Reservation.find({
      reservationDate: new Date(date),
      status: "confirmed",
    }).select("table");

    const reservedTableIds = reservations.map(
      (reservation) => reservation.table,
    );

    const availableTables = await Table.find({
      _id: { $nin: reservedTableIds },
      status: "available",
    });

    res.status(200).json({
      message: "Available tables fetched successfully",
      tables: availableTables,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch available tables",
      error: error.message,
    });
  }
};
module.exports = {
  getTables,
  getTableById,
  createTable,
  updateTable,
  deleteTable,
  getAvailableTables,
};
