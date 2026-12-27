
const express = require("express");
const client = require("prom-client");

const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Collect default Node.js and process metrics
client.collectDefaultMetrics();

// =====================================
// GET /health - Application Health Check
// =====================================
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "running"
  });
});

// =====================================
// POST /stock - Stock Calculation
// =====================================
app.post("/stock", (req, res) => {
  const { quantity, sold } = req.body || {};

  // Validate quantity and sold
  if (
    !Number.isInteger(quantity) ||
    !Number.isInteger(sold) ||
    quantity < 0 ||
    sold < 0 ||
    sold > quantity
  ) {
    return res.status(400).json({
      error: "Invalid quantity or sold value"
    });
  }

  // Calculate remaining stock
  const remainingStock = quantity - sold;

  res.status(200).json({
    remainingStock: remainingStock
  });
});

// =====================================
// GET /metrics - Prometheus Monitoring
// =====================================
app.get("/metrics", async (req, res) => {
  try {
    res.set(
      "Content-Type",
      client.register.contentType
    );

    const metrics = await client.register.metrics();

    res.status(200).end(metrics);
  } catch (error) {
    res.status(500).json({
      error: "Unable to retrieve metrics"
    });
  }
});

// Export app for server and automated tests
module.exports = app;
