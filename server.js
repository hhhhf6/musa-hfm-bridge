const express = require("express");
const app = express();
app.use(express.json());

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

let botState = {
  bot: "EA HFM Bot",
  symbol: "XAUUSD",
  running: false,
  action: "STOP",
  speed: "1x",
  tradeOption: "auto",
  risk: "Medium",
  maxTrades: 10,
  updatedAt: new Date().toISOString()
};

app.get("/api/status", (req, res) => {
  res.json(botState);
});

app.post("/api/status", (req, res) => {
  const { running, action, speed, tradeOption, risk, maxTrades } = req.body || {};

  if (typeof running === "boolean") botState.running = running;
  if (typeof action === "string") botState.action = action;
  if (typeof speed === "string") botState.speed = speed;
  if (typeof tradeOption === "string") botState.tradeOption = tradeOption;
  if (typeof risk === "string") botState.risk = risk;
  if (typeof maxTrades === "number") botState.maxTrades = maxTrades;

  botState.updatedAt = new Date().toISOString();
  res.json(botState);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
