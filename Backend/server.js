require("dotenv").config();
const express = require("express");
const path = require("path")
const cors = require("cors");
const connectDB = require("./Config/db");

// Routes
const snacksRoutes = require("./Routes/snacksRoutes");
const studentsRoutes = require("./Routes/studentsRoutes");
const ordersRoutes = require("./Routes/orderRoutes");

const app = express();

// 🔹 CORS Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// 🔹 Connect Database
connectDB();

// 🔹 Body Parser
app.use(express.json());

// Live Image URL
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// 🔹 API Routes
app.use("/api/snacks", snacksRoutes);
app.use("/api/students", studentsRoutes);
app.use("/api/orders", ordersRoutes);



// 🔹 Start Server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
