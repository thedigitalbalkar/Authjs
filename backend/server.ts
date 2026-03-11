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


const allowedOrigins =  (process.env.FRONTEND_URL || 'http://localhost:5173')
.split(',')
.map((origin: string) => origin.trim())
.filter(Boolean);

app.use(
  cors({
    origin: (process.env.FRONTEND_URL || 'http://localhost:5173').split(',').map(s => s.trim()),
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

app.use(express.json());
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
