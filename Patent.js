/**
 * middleware/auth.js — JWT Authentication Middleware
 */
const jwt  = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // 1. Check Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }
  // 2. Check cookie
  else if (req.cookies && req.cookies.mani_token) {
    token = req.cookies.mani_token;
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized. Please login.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user    = await User.findById(decoded.id).select('-password');

    if (!user) return res.status(401).json({ message: 'User not found.' });
    if (!user.isActive) return res.status(401).json({ message: 'Account has been deactivated.' });
    if (user.isBanned) return res.status(403).json({ message: `Account banned: ${user.banReason}` });

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token invalid or expired. Please login again.' });
  }
};

// Optional auth — attaches user if token present, doesn't fail if not
const optionalAuth = async (req, res, next) => {
  let token = req.headers.authorization?.split(' ')[1] || req.cookies?.mani_token;
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
    } catch {}
  }
  next();
};

module.exports = { protect, optionalAuth };
