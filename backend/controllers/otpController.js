const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Otp = require("../models/Otp");

exports.sendOTP = async (req, res) => {
  try {
    const email = (req.body.email || "").toLowerCase().trim();
    const flow = req.body.flow || "generic";

    if (!email)
      return res.status(400).json({ success: false, message: "Email required" });

    if (flow === "forgot") {
      const user = await User.findOne({ email });
      if (!user)
        return res.status(404).json({ success: false, message: "User not found" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // remove old OTPs for same email + flow
    await Otp.deleteMany({ email, flow });

    await Otp.create({
      email,
      otp,
      flow,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000) // 5 min
    });

    console.log(`[DEV OTP][DB] ${flow} -> ${email} = ${otp}`);

    return res.json({ success: true });
  } catch (err) {
    console.log("OTP SEND ERROR:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.verifyOTP = async (req, res) => {
  try {
    const email = (req.body.email || "").toLowerCase().trim();
    const otp = (req.body.otp || "").trim();

    const record = await Otp.findOne({ email, otp });

    if (!record)
      return res.status(400).json({ success:false, message:"Invalid OTP" });

    if (record.expiresAt < new Date()) {
      await Otp.deleteMany({ email });
      return res.status(400).json({ success:false, message:"OTP expired" });
    }

    await Otp.deleteMany({ email });

    return res.json({ success:true });
  } catch (err) {
    console.log("VERIFY OTP ERROR:", err);
    return res.status(500).json({ success:false, message:"Server error" });
  }
};
