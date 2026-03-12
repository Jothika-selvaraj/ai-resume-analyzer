const fs = require("fs");
const pdfParse = require("pdf-parse");
const Resume = require("../models/Resume");
const analyzeSkills = require("../utils/skillMatcher");

exports.uploadResume = async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const filePath = req.file.path;
    const jobRole = req.body.jobRole;

    console.log("File Path:", filePath);
    console.log("Job Role:", jobRole);

    const buffer = fs.readFileSync(filePath);

    const pdfData = await pdfParse(buffer);

    const extractedText = pdfData.text;

    const skillData = analyzeSkills(extractedText, jobRole);

    const score = Math.round(skillData.matchPercentage);

    const resume = new Resume({
      userId: "123",
      resumeFilePath: filePath,
      extractedText,
      selectedJobRole: jobRole,
      resumeScore: score,
      skillMatchPercentage: skillData.matchPercentage,
      missingSkills: skillData.missingSkills,
      suggestions: ["Improve missing skills"]
    });

    await resume.save();

    res.json({
      score,
      skillMatchPercentage: skillData.matchPercentage,
      missingSkills: skillData.missingSkills
    });

  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};