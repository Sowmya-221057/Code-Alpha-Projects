const express = require("express");

const {
  getTables,
  getTableById,
  createTable,
  updateTable,
  deleteTable,
  getAvailableTables,
} = require("../controllers/tableController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

// Public routes
router.get("/", getTables);
router.get("/available", getAvailableTables);
router.get("/:id", getTableById);

// Admin-only routes
router.post("/", protect, adminOnly, createTable);
router.put("/:id", protect, adminOnly, updateTable);
router.delete("/:id", protect, adminOnly, deleteTable);

module.exports = router;