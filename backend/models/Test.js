const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: { type: [String], required: true },
  correctOption: { type: Number, required: true }, // index of correct option
});

const testSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    subject: { type: String, required: true },
    duration: { type: Number, required: true }, // minutes
    totalMarks: { type: Number, required: true },
    questions: { type: [questionSchema], required: true },
    assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // students assigned
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // teacher/admin
  },
  { timestamps: true }
);

module.exports = mongoose.model("Test", testSchema);
