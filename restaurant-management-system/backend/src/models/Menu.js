const mongoose = require("mongoose");

const ingredientSchema = new mongoose.Schema(
  {
    inventoryItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Inventory",
      required: true,
    },

    quantityRequired: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false },
);

const menuSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    available: {
      type: Boolean,
      default: true,
    },

    ingredients: {
      type: [ingredientSchema],
      default: [],
    },
  },
  { timestamps: true },
);

const Menu = mongoose.model("Menu", menuSchema);

module.exports = Menu;
