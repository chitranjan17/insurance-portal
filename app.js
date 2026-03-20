const express = require("express");
const userRoutes = require("./routes/user");
const authRoutes = require("./routes/auth");
const connectDB = require("./config/db");
const insuranceListRoutes = require("./routes/insuranceList");

const app = express();
app.use(express.json());

// MongoDB connection
connectDB();

// Health check route
app.get("/", (req, res) => {
  res.json({
    host: req.headers.host,
    message: `Server is running on ${req.headers.host}`,
  });
});

// Auth routes
app.use("/api/v1/auth", authRoutes);

// Insurance List routes
app.use("/api/v1/insurances", insuranceListRoutes);

// User routes
app.use("/api/v1/users", userRoutes);

const PORT = 3030;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
