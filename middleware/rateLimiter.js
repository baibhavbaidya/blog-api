const rateLimit = require("express-rate-limit");

// -------------------------
// Public API rate limit
// -------------------------
// Allows normal browsing but prevents abuse
const publicLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // max 100 requests per IP
  message: {
    message: "Too many requests. Please try again later."
  }
});

// -------------------------
// Admin API rate limit
// -------------------------
// Very strict to prevent password brute-force
const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // only 10 requests per IP
  message: {
    message: "Too many admin attempts. Try again later."
  }
});

module.exports = {
  publicLimiter,
  adminLimiter
};
