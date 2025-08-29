const express = require("express");
const router = express.Router();
const { searchProducts } = require("../controllers/searchController");

// 🔍 Search and Filter Products
router.get("/", searchProducts);

module.exports = router;
