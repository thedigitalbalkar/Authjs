import express from 'express';
import {
  getLocationReport,
  exportUsersCSV
} from '../controllers/reportController.js'; // FIXED

import {
  authenticate,
  authorizeAdmin
} from '../middlewares/auth.middleware.js'; // FIXED

export const reportRoutes = express.Router(); // FIXED

reportRoutes.get('/locations', authenticate, authorizeAdmin, getLocationReport); // FIXED
reportRoutes.get('/export', authenticate, authorizeAdmin, exportUsersCSV);
