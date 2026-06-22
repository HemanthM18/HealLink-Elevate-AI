const analyzeSymptoms = require(
  "../services/geminiService"
);

const History = require("../models/History");

const analyzeHealth = async (req, res) => {
  try {
    const { symptoms } = req.body;

    const response =
      await analyzeSymptoms(symptoms);

    await History.create({
      symptoms,
      analysis: response
    });

    res.status(200).json({
      success: true,
      analysis: response
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await History.find()
      .sort({ createdAt: -1 });

    res.status(200).json(history);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error fetching history",
    });
  }
};

module.exports = {
  analyzeHealth,
  getHistory,
};