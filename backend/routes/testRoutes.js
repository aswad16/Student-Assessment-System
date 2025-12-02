const express = require("express");
const router = express.Router();
const Test = require("../models/Test");
const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");

// ---------- Assign Test to students ----------
router.post("/assign/:testId", protect, async (req, res) => {
  try {
    const { testId } = req.params;
    const { studentIds } = req.body; // array of student _id

    if (!studentIds || !Array.isArray(studentIds) || studentIds.length === 0) {
      return res.status(400).json({ message: "Student IDs required" });
    }

    const test = await Test.findById(testId);
    if (!test) return res.status(404).json({ message: "Test not found" });

    // Only teacher/admin can assign
    if (req.user.role !== "teacher" && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Add student IDs, avoid duplicates
    studentIds.forEach(id => {
      if (!test.assignedTo.includes(id)) {
        test.assignedTo.push(id);
      }
    });

    await test.save();
    res.json({ success: true, message: "Test assigned successfully", test });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
