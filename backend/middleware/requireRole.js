// middlewares/requireRole.js
module.exports = (allowed = []) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ success:false, message:"Unauthorized" });
  if (!allowed.includes(req.user.role)) return res.status(403).json({ success:false, message:"Forbidden" });
  next();
};
