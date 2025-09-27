require("dotenv").config();
const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
app.use(cors());
app.use(express.json());

const BASE_URL = "https://live.trading212.com/api/v0";

// Get total profit/loss and open positions
app.get("/api/summary", async (req, res) => {
  const apiKey = req.headers["authorization"];
  if (!apiKey) return res.status(401).json({ error: "Missing API key" });

  try {
    // Get account summary
    const summaryRes = await fetch(`${BASE_URL}/equity/account/summary`, {
      headers: { "Authorization": apiKey, "Accept": "application/json" }
    });
    const summary = await summaryRes.json();

    // Get open positions
    const positionsRes = await fetch(`${BASE_URL}/equity/positions`, {
      headers: { "Authorization": apiKey, "Accept": "application/json" }
    });
    const positions = await positionsRes.json();

    res.json({
      totalProfitLoss: summary.totalResult,
      openPositions: positions
    });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// Get recent trades
app.get("/api/trades", async (req, res) => {
  const apiKey = req.headers["authorization"];
  if (!apiKey) return res.status(401).json({ error: "Missing API key" });

  try {
    const tradesRes = await fetch(`${BASE_URL}/equity/orders`, {
      headers: { "Authorization": apiKey, "Accept": "application/json" }
    });
    const trades = await tradesRes.json();
    res.json(trades);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
