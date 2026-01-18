const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const articleRoutes = require("./routes/articleRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Load env variables
require("dotenv").config();

const app = express();

app.use(cors()); 
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Blog API is running");
});

// Article routes
app.use("/articles", articleRoutes);

const PORT = process.env.PORT || 3000;

// Start app ONLY after DB connects
const startServer = async () => {
  try {
    await connectDB(); // wait for MongoDB connection

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
  }
};

app.use("/admin", require("./routes/adminRoutes"));

startServer();
