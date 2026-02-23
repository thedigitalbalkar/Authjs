import express from 'express'; // FIXED
import { loginUser } from '../controllers/auth.controller.js'; // FIXED

export const authRoutes = express.Router(); // FIXED

authRoutes.post('/login', loginUser);
