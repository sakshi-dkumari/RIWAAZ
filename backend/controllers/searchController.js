const Product = require("../models/Product");

// 🔍 Search and Filter Controller
exports.searchProducts = async (req, res) => {
  try {
    const { keyword, category, state, minPrice, maxPrice, size } = req.query;

    let filters = {};

    if (keyword) {
      filters.title = { $regex: keyword, $options: "i" }; // case-insensitive
    }

    if (category) {
      filters.category = category;
    }

    if (state) {
      filters.state = state;
    }

    if (minPrice || maxPrice) {
      filters.price = {};
      if (minPrice) filters.price.$gte = parseFloat(minPrice);
      if (maxPrice) filters.price.$lte = parseFloat(maxPrice);
    }

    if (size) {
      filters.sizes = size;
    }

    const products = await Product.find(filters);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
