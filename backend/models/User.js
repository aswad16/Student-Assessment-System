// backend/models/User.js
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, lowercase: true },
  password: String,
  role: { type: String, enum: ["admin","teacher","student"], default: "student" },
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);
