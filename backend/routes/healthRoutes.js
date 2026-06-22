const express = require("express");

const router = express.Router();

const {
  analyzeHealth,
  getHistory,
} = require("../controllers/healthController");

router.post("/analyze", analyzeHealth);

router.get("/history", getHistory);

module.exports = router;