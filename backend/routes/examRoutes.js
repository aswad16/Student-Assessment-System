const express = require("express");
const router = express.Router();
const Test = require("../models/Test");
const { protect } = require("../middleware/authMiddleware");

// ---------- Get Assigned Tests for Student ----------
router.get("/assigned", protect, async (req, res) => {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({ message: "Only students can view assigned tests" });
    }

    const tests = await Test.find({ assignedTo: req.user._id }).select(
      "title subject duration totalMarks"
    );

    res.json({ success: true, tests });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
