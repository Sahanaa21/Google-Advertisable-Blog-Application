import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

export function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    const tokenFromHeader = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
    const tokenFromCookie = req.cookies?.token;
    const token = tokenFromHeader || tokenFromCookie;
    if (!token) return res.status(401).json({ message: 'Unauthorized' });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
}

export function requireRole(role) {
  return async function requireRoleMiddleware(req, res, next) {
    try {
      if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
      const user = await User.findById(req.user.id);
      if (!user) return res.status(401).json({ message: 'Unauthorized' });
      if (user.role !== role) return res.status(403).json({ message: 'Forbidden' });
      return next();
    } catch (err) {
      return res.status(403).json({ message: 'Forbidden' });
    }
  };
}