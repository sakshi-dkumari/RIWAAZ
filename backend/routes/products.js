const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const isAdmin = require("../middleware/admin");
const upload = require("../middleware/upload");
const productController = require("../controllers/productController");

// 🛍️ Create Product (Admin only)
router.post("/", auth, isAdmin, productController.createProduct);

// 📤 Upload Product Image (Public)
router.post("/upload", upload.single("image"), (req, res) => {
  res.status(200).json({
    message: "Image uploaded successfully",
    imagePath: `/uploads/${req.file.filename}`,
  });
});

// 📦 Get All Products (with filter/sort/pagination)
router.get("/", productController.getAllProducts);

// 🔍 Get Product by ID
router.get("/:id", productController.getProductById);

// ❌ Delete Product (Admin only)
router.delete("/:id", auth, isAdmin, productController.deleteProduct);

module.exports = router;
