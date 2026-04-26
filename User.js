/**
 * middleware/admin.js — Admin Role Check
 * Must be used AFTER protect middleware
 */
const isAdmin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    return next();
  }
  return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
};

module.exports = { isAdmin };
