const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();

const { adminLimiter } = require("../middleware/rateLimiter");

/*
  POST /admin/login
  -----------------
  Validates admin password using bcrypt hash
*/
router.post("/login", adminLimiter, async (req, res) => {
  const { password } = req.body;

  // Password missing
  if (!password) {
    return res.status(400).json({
      message: "Password is required"
    });
  }

  try {
    // Compare plain password with hashed password
    const isMatch = await bcrypt.compare(
      password,
      process.env.ADMIN_PASSWORD_HASH
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid admin password"
      });
    }

    // Password correct
    return res.json({
      message: "Admin authenticated successfully"
    });

  } catch (error) {
    console.error("Admin login error:", error);
    return res.status(500).json({
      message: "Server error"
    });
  }
});

module.exports = router;
