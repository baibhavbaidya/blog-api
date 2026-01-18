// Import express
const express = require("express");

// Create router object
// Router helps us define routes separately from main app
const router = express.Router();

const adminAuth = require("../middleware/adminAuth");
const { publicLimiter, adminLimiter } = require("../middleware/rateLimiter");

const {
  createArticle,
  getAllArticles,
  getArticleById,
  updateArticle,
  deleteArticle
} = require("../controllers/articleController");

// -------------------------
// Public routes (rate-limited)
// -------------------------
router.get("/", publicLimiter, getAllArticles);
router.get("/:id", publicLimiter, getArticleById);

// -------------------------
// Admin routes (rate-limited + protected)
// -------------------------
router.post("/", adminLimiter, adminAuth, createArticle);
router.put("/:id", adminLimiter, adminAuth, updateArticle);
router.delete("/:id", adminLimiter, adminAuth, deleteArticle);

module.exports = router;