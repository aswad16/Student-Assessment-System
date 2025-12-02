const express = require("express");
const router = express.Router();
const Attempt = require("../models/Attempt");
const Test = require("../models/Test");
const { protect } = require("../middleware/authMiddleware");

// ---------- Submit Test Attempt ----------
router.post("/submit/:testId", protect, async (req, res) => {
  try {
    const { testId } = req.params;
    const { answers } = req.body;

    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({ message: "Answers required" });
    }

    const test = await Test.findById(testId);
    if (!test) return res.status(404).json({ message: "Test not found" });

    // Check if user already attempted
    const existing = await Attempt.findOne({ student: req.user._id, test: testId });
    if (existing) return res.status(400).json({ message: "Test already attempted" });

    // Calculate score
    let score = 0;
    test.questions.forEach((q, index) => {
      if (answers[index] === q.correctOption) score += 1;
    });

    const attempt = await Attempt.create({
      student: req.user._id,
      test: testId,
      answers,
      score,
    });

    res.json({ success: true, score, attempt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ---------- Get Attempt History ----------
router.get("/history", protect, async (req, res) => {
  try {
    const attempts = await Attempt.find({ student: req.user._id })
      .populate("test", "title subject totalMarks")
      .sort({ createdAt: -1 });
    res.json({ success: true, attempts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
