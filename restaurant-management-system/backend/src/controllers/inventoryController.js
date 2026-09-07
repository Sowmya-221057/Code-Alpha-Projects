const Inventory = require("../models/Inventory");

// Get all inventory items
const getInventory = async (req, res) => {
  try {
    const inventory = await Inventory.find();

    res.status(200).json({
      message: "Inventory fetched successfully",
      inventory,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch inventory",
      error: error.message,
    });
  }
};

// Create inventory item
const createInventoryItem = async (req, res) => {
  try {
    const { itemName, quantity, unit, minimumStock } = req.body;

    const item = await Inventory.create({
      itemName,
      quantity,
      unit,
      minimumStock,
    });

    res.status(201).json({
      message: "Inventory item created successfully",
      item,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create inventory item",
      error: error.message,
    });
  }
};

// Update inventory
const updateInventoryItem = async (req, res) => {
  try {
    const { quantity, minimumStock } = req.body;

    const item = await Inventory.findByIdAndUpdate(
      req.params.id,
      {
        quantity,
        minimumStock,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!item) {
      return res.status(404).json({
        message: "Inventory item not found",
      });
    }

    res.status(200).json({
      message: "Inventory updated successfully",
      item,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update inventory",
      error: error.message,
    });
  }
};

module.exports = {
  getInventory,
  createInventoryItem,
  updateInventoryItem,
};
