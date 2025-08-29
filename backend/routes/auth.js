const express = require("express");
const router = express.Router();
const {
  signup,
  login,
  getProfile,
  updateProfile,
  changePassword,
} = require("../controllers/authController");

const auth = require("../middleware/auth"); // protect profile routes

// 📌 Signup Route
router.post("/signup", signup);

// 📌 Login Route
router.post("/login", login);

// 👤 Get Logged-in User Profile
router.get("/me", auth, getProfile);

// 📝 Update Profile (name/email)
router.put("/me", auth, updateProfile);

// 🔑 Change Password
router.put("/change-password", auth, changePassword);

module.exports = router;
