// backend/controllers/otpController.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// temporary OTP storage (dev-friendly)
let otpStore = {}; 
// { "email@example.com": "123456" }

exports.sendOTP = async (req, res) => {
  try {
    const { email, flow } = req.body;
    if (!email) return res.json({ success: false, message: "Email required" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // save in memory
    otpStore[email] = otp;

    console.log(`[DEV OTP] ${flow} → ${email} => ${otp}`);

    return res.json({ success: true, otp }); // in production remove OTP
  } catch (err) {
    console.log("OTP SEND ERROR:", err);
    return res.json({ success: false });
  }
};


exports.verifyOTP = async (req, res) => {
  try {
    const { email, otp, flow } = req.body;
    if (!email || !otp)
      return res.json({ success: false, message: "Missing fields" });

    const realOtp = otpStore[email];

    if (!realOtp || realOtp !== otp)
      return res.json({ success: false, message: "Invalid OTP" });

    delete otpStore[email];

    if (flow === "forgot") {
      const tempToken = jwt.sign(
        { email },
        process.env.JWT_SECRET,
        { expiresIn: "10m" }
      );

      return res.json({ success: true, tempToken });
    }

    return res.json({ success: true });
  } catch (err) {
    console.log("VERIFY OTP ERROR:", err);
    return res.json({ success: false });
  }
};
