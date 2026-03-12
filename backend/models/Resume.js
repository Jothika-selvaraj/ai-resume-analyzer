const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
  userId: String,
  resumeFilePath: String,
  extractedText: String,
  selectedJobRole: String,
  resumeScore: Number,
  skillMatchPercentage: Number,
  missingSkills: [String],
  suggestions: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Resume", resumeSchema);