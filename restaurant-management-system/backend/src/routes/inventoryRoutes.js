const express = require("express");

const {
  getInventory,
  createInventoryItem,
  updateInventoryItem,
} = require("../controllers/inventoryController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

// Public
router.get("/", getInventory);

// Admin only
router.post("/", protect, adminOnly, createInventoryItem);
router.put("/:id", protect, adminOnly, updateInventoryItem);

module.exports = router;
