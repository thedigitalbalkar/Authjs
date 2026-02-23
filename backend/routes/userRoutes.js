import express from 'express'; // FIXED
import { createUser, getUsers, updateUser } from '../controllers/userController.js'; // FIXED
import { authenticate, authorizeAdmin } from '../middlewares/auth.middleware.js'; // FIXED

export const userRoutes = express.Router(); // FIXED

userRoutes.post('/', createUser);
userRoutes.get('/', authenticate, authorizeAdmin, getUsers);
userRoutes.put('/:id', authenticate, authorizeAdmin, updateUser);
