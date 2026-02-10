// backend/routes/testRoutes.js
const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");
const { createTest, listTests, getTest } = require("../controllers/testController");

// Teacher creates test
router.post("/create", protect, requireRole(["teacher","admin"]), createTest);

// list tests
router.get("/list", protect, listTests);

// get single test (for attempt)
router.get("/:id", protect, getTest);

module.exports = router;
