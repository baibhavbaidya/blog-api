const bcrypt = require("bcryptjs");

// Middleware to protect admin routes
async function adminAuth(req, res, next) {
  // Password sent from frontend
  const adminPassword = req.headers["x-admin-password"];

  if (!adminPassword) {
    return res.status(401).json({ message: "Admin password required" });
  }

  // Hashed password from environment
  const storedHash = process.env.ADMIN_PASSWORD_HASH;

  // Compare plain password with hashed password
  const isMatch = await bcrypt.compare(adminPassword, storedHash);

  if (!isMatch) {
    return res.status(403).json({ message: "Invalid admin password" });
  }

  // Password is correct
  next();
}

module.exports = adminAuth;
