// backend/routes/assignmentRoutes.js
const express = require("express");
const router = express.Router();

const {
  createAssignment,
  getAssignmentsForUser,
  getAssignmentsCreated,
  getAssignmentById,
  deleteAssignment
} = require("../controllers/assignmentController");

const { protect } = require("../middleware/authMiddleware");
const requireRole = require("../middleware/requireRole");

// teacher creates
router.post("/", protect, requireRole(["teacher","admin"]), createAssignment);

// teacher view their created
router.get("/created", protect, requireRole(["teacher","admin"]), getAssignmentsCreated);

// student / any logged-in user -> see assignments applicable to them
router.get("/", protect, getAssignmentsForUser);

// public fetch single assignment (protected still)
router.get("/:id", protect, getAssignmentById);

// delete assignment
router.delete("/:id", protect, requireRole(["teacher","admin"]), deleteAssignment);

module.exports = router;
