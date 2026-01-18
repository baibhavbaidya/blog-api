// Import mongoose
const mongoose = require("mongoose");

// Create schema for Article (blog post)
const articleSchema = new mongoose.Schema(
  {
    // Blog title
    title: {
      type: String,
      required: true, // title must be provided
      trim: true
    },

    // Main blog content
    content: {
      type: String,
      required: true
    },

    // Author name
    author: {
      type: String,
      required: true
    },

    // Optional tags (array of strings)
    tags: {
      type: [String],
      default: []
    },

    // Published or draft
    published: {
      type: Boolean,
      default: true
    }
  },
  {
    // Automatically adds createdAt and updatedAt
    timestamps: true
  }
);

// Create model from schema
const Article = mongoose.model("Article", articleSchema);

// Export model so controllers can use it
module.exports = Article;
