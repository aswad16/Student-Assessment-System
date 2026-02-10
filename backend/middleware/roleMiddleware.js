// backend/middleware/roleMiddleware.js
exports.requireRole = (roleArray) => {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ success:false, message: "Unauthorized" });
    if (!roleArray.includes(req.user.role)) return res.status(403).json({ success:false, message: "Forbidden" });
    next();
  };
};
