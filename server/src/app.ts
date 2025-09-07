import express from 'express';
import cors from 'cors';
import contentRoutes from './WebAPI/routes/ContentRoutes';
import userRoutes from './WebAPI/routes/UserRoutes';
import authRoutes from './WebAPI/routes/AuthRoutes';

require('dotenv').config();

const app = express();

// Global Middlewares
app.use(cors());
app.use(express.json());

// Root ruta za proveru da je API aktivan
app.get('/', (req, res) => {
  res.send('API je aktivan! Koristi /api/v1/contents, /api/v1/users ili /api/v1/auth');
});

// Register API routes
app.use('/api/v1/contents', contentRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/auth', authRoutes);

export default app;