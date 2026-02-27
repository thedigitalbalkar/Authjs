// // Authentication + authorization middleware for protected routes.
// import jwt from 'jsonwebtoken'; // FIXED
// import { UserRole } from '../consts/user.const.js'; // FIXED

// // Validates JWT from Authorization header and attaches decoded payload.
// export function authenticate(req, res, next) { // FIXED
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith('Bearer ')) {
//     return res.status(401).json({
//       message: 'No token provided'
//     });
//   }

//   const token = authHeader.split(' ')[1];

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch (err) {
//     return res.status(401).json({
//       message: 'Invalid or expired token'
//     });
//   }
// }

// // Allows only admin users to continue.
// export function authorizeAdmin(req, res, next) { // FIXED
//   if (!req.user || req.user.role !== UserRole.Admin) {
//     return res.status(403).json({
//       message: 'Admins only'
//     });
//   }

//   next();
// }


// TypeScript Version ⤵
// Authentication + authorization middleware for protected routes.
import jwt from 'jsonwebtoken'; // FIXED
import { UserRole } from '../consts/user.const.js'; // FIXED
import type { Request, Response, NextFunction } from 'express';

type JwtPayload = {
  username: string
  fullName: string;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
}

export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}

// Validates JWT from Authorization header and attaches decoded payload.
export function authenticate(req: AuthenticatedRequest, 
  res: Response, 
  next: NextFunction): Response | void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'No token provided'
    });
  }

  const token = authHeader.split(' ')[1];
const secret = process.env.JWT_SECRET;

if (!secret) {
  return res.status(500).json({
    message: 'JWT secret not configured'
  });
}

  try {
    const decoded = jwt.verify(token, secret) as JwtPayload;
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({
      message: 'Invalid or expired token'
    });
  }
}

// Allows only admin users to continue.
export function authorizeAdmin(
  req: AuthenticatedRequest, 
  res: Response, 
  next: NextFunction): Response | void { // FIXED
  if (!req.user || req.user.role !== UserRole.Admin) {
    return res.status(403).json({
      message: 'Admins only'
    });
  }

  next();
}
