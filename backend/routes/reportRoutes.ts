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

// Admin-only grouped location report.
reportRoutes.get('/locations', authenticate, authorizeAdmin, getLocationReport); // FIXED

// Admin-only CSV export of non-admin users.
reportRoutes.get('/export', authenticate, authorizeAdmin, exportUsersCSV);
