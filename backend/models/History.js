const mongoose = require("mongoose");

const historySchema = new mongoose.Schema({
  symptoms: {
    type: String,
    required: true
  },

  analysis: {
    type: String,
    required: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model(
  "History",
  historySchema
);