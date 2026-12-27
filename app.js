
const express = require("express");

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "running" });
});

app.post("/stock", (req, res) => {
  const { quantity, sold } = req.body || {};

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

  res.json({
    remainingStock: quantity - sold
  });
});

module.exports = app;
