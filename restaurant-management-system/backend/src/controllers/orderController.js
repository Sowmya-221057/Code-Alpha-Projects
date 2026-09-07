const Order = require("../models/Order");
const Menu = require("../models/Menu");
const Inventory = require("../models/Inventory");

// Create order
const createOrder = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        message: "Order must contain at least one item",
      });
    }

    let totalAmount = 0;
    const orderItems = [];

    // Check menu items and calculate total
    for (const item of items) {
      const menuItem = await Menu.findById(item.menuItem).populate(
        "ingredients.inventoryItem",
      );

      if (!menuItem) {
        return res.status(404).json({
          message: "Menu item not found",
        });
      }

      if (!menuItem.available) {
        return res.status(400).json({
          message: `${menuItem.name} is currently unavailable`,
        });
      }

      const quantity = item.quantity;

      // Check inventory availability
      for (const ingredient of menuItem.ingredients) {
        const requiredQuantity = ingredient.quantityRequired * quantity;

        if (ingredient.inventoryItem.quantity < requiredQuantity) {
          return res.status(400).json({
            message: `Not enough ${ingredient.inventoryItem.itemName} in inventory`,
          });
        }
      }

      totalAmount += menuItem.price * quantity;

      orderItems.push({
        menuItem: menuItem._id,
        quantity,
        price: menuItem.price,
      });
    }

    // Deduct inventory
    for (const item of items) {
      const menuItem = await Menu.findById(item.menuItem).populate(
        "ingredients.inventoryItem",
      );

      for (const ingredient of menuItem.ingredients) {
        const requiredQuantity = ingredient.quantityRequired * item.quantity;

        await Inventory.findByIdAndUpdate(ingredient.inventoryItem._id, {
          $inc: {
            quantity: -requiredQuantity,
          },
        });
      }
    }

    // Create order
    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      totalAmount,
    });

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to place order",
      error: error.message,
    });
  }
};

// Get user's orders
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id,
    })
      .populate("items.menuItem")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Orders fetched successfully",
      orders,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

// Get one order
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).populate("items.menuItem");

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json({
      message: "Order fetched successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch order",
      error: error.message,
    });
  }
};
// Get all orders - Admin
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.menuItem")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All orders fetched successfully",
      orders,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch all orders",
      error: error.message,
    });
  }
};
// Update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["pending", "preparing", "completed", "cancelled"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json({
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update order status",
      error: error.message,
    });
  }
};
module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
};
