const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");
const auth = require("../middleware/auth"); // Authentication middleware

// ➕ Add to Cart
router.post("/add", auth, cartController.addToCart);

// 🛒 Get Cart
router.get("/", auth, cartController.getCart);

// ❌ Remove from Cart
router.delete("/:productId", auth, cartController.removeFromCart);

module.exports = router;
