import { Router } from 'express';
import healthRoutes from './health.routes.js';

const router = Router();

router.use('/health', healthRoutes);

// resume.routes.js and analyze.routes.js will be added in Phase 3 & 4.

export default router;
