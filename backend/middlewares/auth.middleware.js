// Authentication + authorization middleware for protected routes.
import jwt from 'jsonwebtoken'; // FIXED
import { UserRole } from '../consts/user.const.js'; // FIXED

// Validates JWT from Authorization header and attaches decoded payload.
export function authenticate(req, res, next) { // FIXED
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'No token provided'
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      message: 'Invalid or expired token'
    });
  }
}

// Allows only admin users to continue.
export function authorizeAdmin(req, res, next) { // FIXED
  if (!req.user || req.user.role !== UserRole.Admin) {
    return res.status(403).json({
      message: 'Admins only'
    });
  }

  next();
}
