// backend/models/Assignment.js
const mongoose = require("mongoose");

const AssignmentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  test: { type: mongoose.Schema.Types.ObjectId, ref: "Test", required: true },
  // explicitly assign to specific students (optional)
  assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  // or assign by role e.g. "student" will mean all users with role student
  assignedRole: { type: String, enum: ["student", "teacher", "admin", ""], default: "student" },
  startAt: { type: Date, default: Date.now },    // when assignment becomes active
  endAt: { type: Date },                         // when assignment ends (optional)
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // teacher
  timeLimit: { type: Number }, // optional override in minutes
  visible: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model("Assignment", AssignmentSchema);
