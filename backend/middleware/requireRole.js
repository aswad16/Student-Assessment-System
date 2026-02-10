module.exports = function requireRole(role) {
  // role can be string or array
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ success:false, message:"Unauthorized" });
    const roles = Array.isArray(role) ? role : [role];
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ success:false, message:"Forbidden - insufficient role" });
    }
    next();
  };
};
