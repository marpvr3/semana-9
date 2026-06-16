import express from 'express';
import dotenv from 'dotenv';
import chalk from 'chalk';
import path from 'path';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';
import userRouter from './routes/userRouter.js';
import recipeRouter from './routes/recipeRouter.js';
import reviewRouter from './routes/reviewRouter.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

await connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Permite conectar el frontend React de Lyria con la API local.
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', FRONTEND_URL);
  res.header('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
});
app.use('/', express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

app.get('/api', (req, res) => {
  res.json({
    status: 'ok',
    name: 'Lyria API',
    message: 'API REST para gestionar usuarios, recetas y reseñas de Lyria.',
  });
});

app.use('/api/users', userRouter);
app.use('/api/recipes', recipeRouter);
app.use('/api/reviews', reviewRouter);

app.use((req, res) => {
  res.status(404).json({ status: 'error', message: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
  console.log(chalk.green(`Servidor Web iniciado en http://localhost:${PORT}`));
});
