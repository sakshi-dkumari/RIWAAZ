const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app = express();
dotenv.config();

// 🔗 Route Imports
const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");
const reviewRoutes = require("./routes/reviews");
const orderRoutes = require("./routes/order");
const authRoutes = require("./routes/auth");
const wishlistRoutes = require("./routes/wishlist");
const uploadRoutes = require("./routes/upload");

// 📦 Middleware
app.use(cors());
app.use(express.json());

// 📁 Serve uploaded images
app.use("/uploads", express.static("uploads"));

// 🛣️ API Routes
app.use("/api/auth", authRoutes);               // ✅ Auth Routes
app.use("/api/wishlist", wishlistRoutes);       // 💖 Wishlist
app.use("/api/products", productRoutes);        // 🛍 Products
app.use("/api/cart", cartRoutes);               // 🛒 Cart
app.use("/api/reviews", reviewRoutes);          // ⭐ Reviews
app.use("/api/orders", orderRoutes);            // 📦 Orders
app.use("/api/upload", uploadRoutes);           // 📤 Image Upload
app.use("/api/orders", require("./routes/order"));
// 🏁 Root route
app.get("/", (req, res) => {
  res.send("Welcome to Riwaaz Backend API");
});

module.exports = app;
