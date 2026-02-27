/**
 * =====================================================
 * LEGACY SERVER ENTRY (COMMENTED AFTER TS MIGRATION)
 * =====================================================
 *
 * import dotenv from 'dotenv';
 * import express from 'express';
 * import cors from 'cors';
 * import { connectDB } from './config/db.js';
 * import { userRoutes } from './routes/userRoutes.js';
 * import { authRoutes } from './routes/authRoutes.js';
 * import { reportRoutes } from './routes/reportRoutes.js';
 *
 * dotenv.config();
 *
 * const app = express();
 *
 * app.use(express.json());
 *
 * if (process.env.IS_DEV === 'true') {
 *   app.use(cors());
 * }
 *
 * app.use('/users', userRoutes);
 * app.use('/reports', reportRoutes);
 * app.use('/', authRoutes);
 *
 * app.get('/', (req, res) => {
 *   res.send(`Server running on port ${process.env.PORT}`);
 * });
 *
 * connectDB();
 *
 * app.listen(process.env.PORT, () => {
 *   console.log(`Server running on http://localhost:${process.env.PORT}`);
 * });
 */

// Migrated to TypeScript entry file: `server.ts`.
