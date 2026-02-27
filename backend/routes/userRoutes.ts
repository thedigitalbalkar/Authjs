import express from 'express'; // FIXED
import { createUser, getUsers, updateUser } from '../controllers/userController.js'; // FIXED
import { authenticate, authorizeAdmin } from '../middlewares/auth.middleware.js'; // FIXED

export const userRoutes = express.Router(); // FIXED

// Public signup/create endpoint.
userRoutes.post('/', createUser);

// Admin-only list endpoint with pagination.
userRoutes.get('/', authenticate, authorizeAdmin, getUsers);

// Admin-only user update endpoint.
userRoutes.put('/:id', authenticate, authorizeAdmin, updateUser);
