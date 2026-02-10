// backend/routes/attemptRoutes.js
const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");
const attemptController = require("../controllers/attemptController");

// Submit attempt (student)
router.post("/submit/:testId", protect, attemptController.submitAttempt);

// Teacher evaluates
router.post("/evaluate", protect, requireRole(["teacher","admin"]), attemptController.evaluateAttempt);

// get student's history
router.get("/history", protect, attemptController.getHistory);

// get attempt by id (teacher or student)
router.get("/:id", protect, attemptController.getAttemptById);

module.exports = router;
