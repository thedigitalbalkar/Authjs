/**
 * =====================================================
 * MAIN SERVER ENTRY FILE
 * =====================================================
 * Responsibilities:
 * 1. Load environment variables
 * 2. Initialize Express app
 * 3. Apply global middleware
 * 4. Mount route modules
 * 5. Start server
 * =====================================================
 */

import dotenv from 'dotenv'; //fixed
import express from 'express'; //fixed
import cors from 'cors'; //fixed
import { connectDB } from './config/db.js';
import { userRoutes } from './routes/userRoutes.js';
import { authRoutes } from './routes/authRoutes.js';

dotenv.config(); //fixed

const app = express();

app.use(express.json());

if (process.env.IS_DEV === 'true') {
  console.log('Running in development mode - enabling CORS');
  app.use(cors());
}

app.use('/users', userRoutes);
app.use('/', authRoutes);

app.get('/', (req, res) => {
  res.send(`Server running on port ${process.env.PORT}`); //fixed
});

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`); //fixed
});
