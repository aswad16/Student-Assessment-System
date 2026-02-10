// backend/controllers/assignmentController.js
const Assignment = require("../models/Assignment");
const Test = require("../models/Test");
const User = require("../models/User");

/**
 * Teacher creates an assignment for a test
 * POST /api/assignments
 * body: { title, description, testId, assignedTo: [userIds], assignedRole, startAt, endAt, timeLimit }
 * protect + requireRole(["teacher","admin"])
 */
exports.createAssignment = async (req, res) => {
  try {
    const { title, description, testId, assignedTo = [], assignedRole = "student", startAt, endAt, timeLimit } = req.body;
    if (!title || !testId) return res.status(400).json({ success: false, message: "title and testId required" });

    const test = await Test.findById(testId);
    if (!test) return res.status(404).json({ success: false, message: "Test not found" });

    const assignment = await Assignment.create({
      title,
      description,
      test: testId,
      assignedTo,
      assignedRole,
      startAt: startAt ? new Date(startAt) : new Date(),
      endAt: endAt ? new Date(endAt) : null,
      createdBy: req.user._id,
      timeLimit,
    });

    return res.json({ success: true, assignment });
  } catch (err) {
    console.error("CREATE ASSIGNMENT ERR:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * Get assignments visible to current user
 * GET /api/assignments (student view) - returns assignments with populated test
 * protect
 */
exports.getAssignmentsForUser = async (req, res) => {
  try {
    const user = req.user;
    const now = new Date();

    // assignments directly to user OR assigned by role OR assigned to everyone (assignedRole)
    const query = {
      visible: true,
      $and: [
        {
          $or: [
            { assignedTo: user._id },
            { assignedRole: user.role },
            { assignedRole: "student", /* if user is student but keep generic */ }
          ]
        }
      ]
    };

    // Make sure active window if startAt/endAt present
    query.$and.push({
      $or: [
        { startAt: { $lte: now }, endAt: { $gte: now } },
        { startAt: { $lte: now }, endAt: null },
        { startAt: { $lte: now } }
      ]
    });

    // For students we want assignedRole "student" OR explicit
    if (user.role === "student") {
      // keep query as-is
    }

    const assignments = await Assignment.find({
      visible: true,
      $or: [
        { assignedTo: user._id },
        { assignedRole: user.role }
      ],
      $or: [
        { endAt: { $exists: false } },
        { endAt: null },
        { endAt: { $gte: now } }
      ],
      startAt: { $lte: now }
    }).populate("test").sort({ startAt: 1 });

    return res.json({ success: true, assignments });
  } catch (err) {
    console.error("GET ASSIGNMENTS ERR:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * Teacher: get assignments created by the teacher
 * GET /api/assignments/created
 * protect + requireRole(["teacher","admin"])
 */
exports.getAssignmentsCreated = async (req, res) => {
  try {
    const assignments = await Assignment.find({ createdBy: req.user._id }).populate("test").sort({ createdAt: -1 });
    return res.json({ success: true, assignments });
  } catch (err) {
    console.error("GET CREATED ASSIGNMENTS:", err);
    return res.status(500).json({ success: false });
  }
};

/**
 * GET /api/assignments/:id
 */
exports.getAssignmentById = async (req, res) => {
  try {
    const asg = await Assignment.findById(req.params.id).populate("test").populate("createdBy", "name email");
    if (!asg) return res.status(404).json({ success: false, message: "Not found" });
    return res.json({ success: true, assignment: asg });
  } catch (err) {
    console.error("GET ASSIGNMENT ERR:", err);
    return res.status(500).json({ success: false });
  }
};

/**
 * Delete assignment (teacher who created it or admin)
 * DELETE /api/assignments/:id
 * protect + requireRole(["teacher","admin"])
 */
exports.deleteAssignment = async (req, res) => {
  try {
    const asg = await Assignment.findById(req.params.id);
    if (!asg) return res.status(404).json({ success: false, message: "Not found" });

    // teacher can delete only their own assignment
    if (req.user.role === "teacher" && String(asg.createdBy) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    await asg.remove();
    return res.json({ success: true });
  } catch (err) {
    console.error("DELETE ASSIGN ERR:", err);
    return res.status(500).json({ success: false });
  }
};
