# 📝 Blog API (Backend)

A clean REST API for a personal blogging platform built with Node.js, Express, and MongoDB.

🔗 **Live API:** [bb-cli-blog-api.onrender.com](https://bb-cli-blog-api.onrender.com)  
🌐 🔗 **Live Demo:** [bb-cli-blog.netlify.app](https://bb-cli-blog.netlify.app/)

---

## 🚀 Features

- CRUD operations for blog articles
- Pagination support (5 articles per page)
- Search and filtering
- Secure admin authentication with bcrypt
- Rate limiting to prevent abuse
- Production-ready deployment

---

## 🛠 Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **bcryptjs** - Password hashing
- **express-rate-limit** - API rate limiting
- **sanitize-html** - Content sanitization

---

## 📂 Project Structure

```
blog-api/
├── controllers/
│   └── articleController.js    # Article CRUD logic
├── models/
│   └── Article.js               # Mongoose schema
├── routes/
│   ├── articleRoutes.js         # Article endpoints
│   └── adminRoutes.js           # Admin login
├── middleware/
│   ├── adminAuth.js             # Authentication
│   └── rateLimiter.js           # Rate limiting
├── config/
│   └── db.js                    # MongoDB connection
├── index.js                     # App entry point
└── .env                         # Environment variables
```

---

## 🌐 API Endpoints

### Public Routes
```
GET  /articles              # Get all articles (paginated)
GET  /articles/:id          # Get single article
```

### Admin Routes (Protected)
```
POST   /articles            # Create article
PUT    /articles/:id        # Update article
DELETE /articles/:id        # Delete article
POST   /admin/login         # Validate admin password
```

**Admin routes require:**
```
Headers: {
  "x-admin-password": "your_password"
}
```

---

## ⚙️ Environment Variables

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
ADMIN_PASSWORD_HASH=your_bcrypt_hashed_password
PORT=3000
```

---

## ▶️ Run Locally

```bash
# Install dependencies
npm install

# Start server
npm start
```

Server runs on `http://localhost:3000`

---

## 🔐 Security Features

- Admin password hashed with bcrypt
- Rate limiting on all routes
- Content sanitization to prevent XSS
- Protected admin routes with custom middleware
- No secrets in version control

---

## 📌 Author

**Baibhav Baidya**  
B.Tech CSE, 3rd Year  
Building products & learning full-stack development

---

## 🚀 Deployment

Deployed on **Render** with automatic builds from GitHub.

**Live API:** [bb-cli-blog-api.onrender.com](https://bb-cli-blog-api.onrender.com)  
**Frontend Demo:** [bb-cli-blog.netlify.app](https://bb-cli-blog.netlify.app/)
