const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    images: [
      {
        url: String,
        public_id: String,
      },
    ],

    category: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    sizes: [String], // e.g. ["S", "M", "L"]

    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
