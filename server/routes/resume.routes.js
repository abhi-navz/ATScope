import { Router } from 'express';
import { handleResumeUpload } from '../middleware/upload.middleware.js';
import { uploadAndParseResume } from '../controllers/resume.controller.js';

const router = Router();

router.post('/upload', handleResumeUpload, uploadAndParseResume);

export default router;