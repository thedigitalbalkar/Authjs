/**
 * =====================================================
 * MAIN SERVER ENTRY FILE
 * =====================================================
 */

import dotenv from 'dotenv'; // FIXED
import express from 'express'; // FIXED
import cors from 'cors'; // FIXED
import { connectDB } from './config/db.js';
import { userRoutes } from './routes/userRoutes.js'; // FIXED
import { authRoutes } from './routes/authRoutes.js'; // FIXED
import { reportRoutes } from './routes/reportRoutes.js'; // FIXED

dotenv.config(); // FIXED

const app = express();

app.use(express.json());

if (process.env.IS_DEV === 'true') {
  app.use(cors());
}

app.use('/users', userRoutes);
app.use('/reports', reportRoutes); // FIXED
app.use('/', authRoutes);

app.get('/', (req, res) => {
  res.send(`Server running on port ${process.env.PORT}`); // FIXED
});

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`); // FIXED
});
