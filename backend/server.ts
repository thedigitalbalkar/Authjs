import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import { userRoutes } from './routes/userRoutes.js';
import { authRoutes } from './routes/authRoutes.js';
import { reportRoutes } from './routes/reportRoutes.js';

dotenv.config();

const app = express();
const port: number = Number(process.env.PORT) || 8000;

app.use(express.json());

if (process.env.IS_DEV === 'true') {
  app.use(cors());
}

app.use('/users', userRoutes);
app.use('/reports', reportRoutes);
app.use('/', authRoutes);

app.get('/', (_req: Request, res: Response) => {
  res.send(`Server running on port ${port}`);
});

connectDB();

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
