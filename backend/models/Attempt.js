// backend/models/Attempt.js
const mongoose = require("mongoose");

const AnswerSchema = new mongoose.Schema({
  questionId: { type: mongoose.Schema.Types.ObjectId },
  type: String,
  response: mongoose.Schema.Types.Mixed,
  marksObtained: Number,
  isCorrect: Boolean,
});

const AttemptSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  test: { type: mongoose.Schema.Types.ObjectId, ref: "Test" },
  answers: [AnswerSchema],
  score: Number,
  totalMarks: Number,
  autoScored: { type: Boolean, default: true },
  manualReviewRequired: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("Attempt", AttemptSchema);
