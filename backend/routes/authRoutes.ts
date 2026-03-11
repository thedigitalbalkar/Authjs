import express from 'express'; // FIXED
import { loginUser, getMe } from '../controllers/auth.controller.js'; // FIXED
import { authenticate } from '../middlewares/auth.middleware.js';

export const authRoutes = express.Router(); // FIXED

// Public endpoint for user/admin login.
authRoutes.post('/login', loginUser);
authRoutes.get('/me', authenticate, getMe)
