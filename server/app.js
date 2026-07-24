import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { env } from './config/env.js';
import apiRoutes from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

// --- Global middleware ---
app.use(cors({ origin: env.clientOrigin }));
app.use(express.json());
app.use(morgan(env.nodeEnv === 'development' ? 'dev' : 'combined'));

// --- Routes ---
app.use('/api', apiRoutes);

// --- 404 + error handling (order matters: must be last) ---
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
