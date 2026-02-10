// backend/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.protect = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer ")) return res.status(401).json({ success:false, message: "Unauthorized" });

    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ success:false, message: "Unauthorized" });

    req.user = user;
    next();
  } catch (err) {
    console.error("AUTH ERR:", err.message || err);
    return res.status(401).json({ success:false, message: "Unauthorized" });
  }
};
