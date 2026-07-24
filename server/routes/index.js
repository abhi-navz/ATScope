import { Router } from 'express';
import healthRoutes from './health.routes.js';
import resumeRoutes from './resume.routes.js';
import analyzeRoutes from './analyze.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/resume', resumeRoutes);
router.use('/analyze', analyzeRoutes);

export default router;