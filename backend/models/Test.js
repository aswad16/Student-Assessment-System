// backend/models/Test.js
const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema({
  text: String,
  type: { type: String, enum: ["mcq", "truefalse", "fill", "subjective"], default: "mcq" },
  options: [{ text: String }],     // For MCQ only
  correctAnswer: mongoose.Schema.Types.Mixed, 
  marks: { type: Number, default: 1 },
  negative: { type: Number, default: 0 },
});

const TestSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    duration: Number, // minutes
    autoScore: { type: Boolean, default: true },
    showResultInstantly: { type: Boolean, default: true },
    randomize: { type: Boolean, default: false },
    questions: [QuestionSchema],
    totalMarks: Number,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Test", TestSchema);
