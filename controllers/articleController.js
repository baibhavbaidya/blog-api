// Import Article model
const Article = require("../models/Article");
const sanitizeHtml = require("sanitize-html");


// CREATE article
exports.createArticle = async (req, res) => {
  try {
    const sanitizedContent = sanitizeHtml(req.body.content, {
      allowedTags: [],
      allowedAttributes: {}
    });

    const article = await Article.create({
      ...req.body,
      content: sanitizedContent
    });

    res.status(201).json(article);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// READ all articles
exports.getAllArticles = async (req, res) => {
  try {
    // Extract query parameters
    const {
      author,
      tag,
      published,
      page = 1,
      limit = 5,
      sort = "createdAt",
      order = "desc"
    } = req.query;

    // Build filter object
    let filter = {};

    if (author) {
      filter.author = author;
    }

    if (published !== undefined) {
      filter.published = published === "true";
    }

    if (tag) {
      filter.tags = tag;
    }

    // Pagination logic
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    const skip = (pageNumber - 1) * limitNumber;

    // Sorting logic
    const sortOrder = order === "asc" ? 1 : -1;

    // Fetch articles from DB
    const articles = await Article.find(filter)
      .sort({ [sort]: sortOrder })
      .skip(skip)
      .limit(limitNumber);

    // Total count (for frontend pagination)
    const totalArticles = await Article.countDocuments(filter);

    res.json({
      totalArticles,
      currentPage: pageNumber,
      totalPages: Math.ceil(totalArticles / limitNumber),
      articles
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// READ single article by ID
exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.json(article);
  } catch (error) {
    res.status(400).json({ message: "Invalid article ID" });
  }
};

// UPDATE article
exports.updateArticle = async (req, res) => {
  try {
    if (req.body.content) {
      req.body.content = sanitizeHtml(req.body.content, {
        allowedTags: [],
        allowedAttributes: {}
      });
    }

    const updatedArticle = await Article.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedArticle) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.json(updatedArticle);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// DELETE article
exports.deleteArticle = async (req, res) => {
  try {
    const deletedArticle = await Article.findByIdAndDelete(req.params.id);

    if (!deletedArticle) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.json({ message: "Article deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid article ID" });
  }
};
