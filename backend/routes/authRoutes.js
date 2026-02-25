import express from 'express'; // FIXED
import { loginUser } from '../controllers/auth.controller.js'; // FIXED

export const authRoutes = express.Router(); // FIXED

// Public endpoint for user/admin login.
authRoutes.post('/login', loginUser);
