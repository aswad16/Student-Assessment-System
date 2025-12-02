const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema({
  questionId: { type: mongoose.Schema.Types.ObjectId, required: true },
  selectedOption: { type: Number, required: true },
});

const attemptSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    test: { type: mongoose.Schema.Types.ObjectId, ref: "Test", required: true },
    answers: [answerSchema],
    score: { type: Number, default: 0 },
    submittedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Attempt", attemptSchema);
