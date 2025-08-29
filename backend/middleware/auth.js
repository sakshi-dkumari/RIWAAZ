const jwt = require("jsonwebtoken");

// 🔐 Middleware to authenticate user via JWT
const authenticateUser = (req, res, next) => {
  try {
    // 🛡 Extract token from Authorization header (Bearer <token>)
    let token = req.header("Authorization");
    if (token && token.startsWith("Bearer ")) {
      token = token.slice(7); // remove "Bearer " prefix
    }

    // ❌ No token found
    if (!token) {
      return res.status(401).json({ message: "Access Denied. No token provided." });
    }

    // ✅ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to req
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token", error });
  }
};

module.exports = authenticateUser;
