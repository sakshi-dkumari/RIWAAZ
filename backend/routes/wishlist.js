const express = require("express");
const router = express.Router();
const wishlistController = require("../controllers/wishlistController");
const auth = require("../middleware/auth"); // ✅ Use direct import (function)

// 💖 Add to wishlist
router.post("/add", auth, wishlistController.addToWishlist);

// 📄 Get wishlist
router.get("/", auth, wishlistController.getWishlist);

// ❌ Remove from wishlist
router.delete("/:productId", auth, wishlistController.removeFromWishlist);

module.exports = router;
