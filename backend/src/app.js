const express = require("express");
const cors = require("cors");

const sprayRoutes = require("./routes/spray.routes");

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/spray", sprayRoutes);

// Health Check (Professional touch)
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    service: "Smart Pesticide System",
    uptime: process.uptime(),
  });
});

module.exports = app;
