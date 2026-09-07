const Menu = require("../models/Menu");

// Get all menu items
const getMenuItems = async (req, res) => {
  try {
    const menuItems = await Menu.find().sort({ category: 1, name: 1 });

    res.status(200).json({
      message: "Menu items fetched successfully",
      menuItems,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch menu items",
      error: error.message,
    });
  }
};

// Get one menu item
const getMenuItemById = async (req, res) => {
  try {
    const menuItem = await Menu.findById(req.params.id);

    if (!menuItem) {
      return res.status(404).json({
        message: "Menu item not found",
      });
    }

    res.status(200).json({
      message: "Menu item fetched successfully",
      menuItem,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch menu item",
      error: error.message,
    });
  }
};

// Create menu item
const createMenuItem = async (req, res) => {
  try {
    const { name, description, price, category, available } = req.body;

    if (!name || price === undefined || !category) {
      return res.status(400).json({
        message: "Name, price and category are required",
      });
    }

    if (Number(price) < 0) {
      return res.status(400).json({
        message: "Price cannot be negative",
      });
    }

    const menuItem = await Menu.create({
      name,
      description,
      price,
      category,
      available,
    });

    res.status(201).json({
      message: "Menu item created successfully",
      menuItem,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create menu item",
      error: error.message,
    });
  }
};

// Update menu item
const updateMenuItem = async (req, res) => {
  try {
    const { name, description, price, category, available } = req.body;

    const menuItem = await Menu.findById(req.params.id);

    if (!menuItem) {
      return res.status(404).json({
        message: "Menu item not found",
      });
    }

    if (price !== undefined && Number(price) < 0) {
      return res.status(400).json({
        message: "Price cannot be negative",
      });
    }

    menuItem.name = name ?? menuItem.name;
    menuItem.description = description ?? menuItem.description;
    menuItem.price = price ?? menuItem.price;
    menuItem.category = category ?? menuItem.category;
    menuItem.available = available ?? menuItem.available;

    await menuItem.save();

    res.status(200).json({
      message: "Menu item updated successfully",
      menuItem,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update menu item",
      error: error.message,
    });
  }
};

// Delete menu item
const deleteMenuItem = async (req, res) => {
  try {
    const menuItem = await Menu.findById(req.params.id);

    if (!menuItem) {
      return res.status(404).json({
        message: "Menu item not found",
      });
    }

    await Menu.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Menu item deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete menu item",
      error: error.message,
    });
  }
};

module.exports = {
  getMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
};
