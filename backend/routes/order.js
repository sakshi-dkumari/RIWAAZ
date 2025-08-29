const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const isAdmin = require("../middleware/admin");
const orderController = require("../controllers/orderController");

// ➕ Place Order
router.post("/", auth, orderController.createOrder);

// 📄 Get Orders of Logged-in User
router.get("/", auth, orderController.getUserOrders);

// ❌ Cancel Order
router.delete("/:id", auth, orderController.cancelOrder);

// 📦 Get User's Orders (User)
router.get("/my-orders", auth, orderController.getUserOrders);

// 🔐 Admin: View All Orders
router.get("/admin", auth, isAdmin, orderController.getAllOrders);

// 🔁 Admin: Update Order Status
router.put("/admin/:id", auth, isAdmin, orderController.updateOrderStatus);

module.exports = router;
