import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../middleware/errorHandler.js';
import { analyzeResume } from '../services/analysis.service.js';

const MIN_RESUME_LENGTH = 50;
const MAX_RESUME_LENGTH = 15000;
const MAX_JOB_DESCRIPTION_LENGTH = 8000;

// POST /api/analyze
// Body: { resumeText: string, jobDescription?: string }
// resumeText is expected to be the text already extracted by
// POST /api/resume/upload (Phase 3) — this endpoint never touches a file.
export const analyze = asyncHandler(async (req, res) => {
  const { resumeText, jobDescription } = req.body;

  if (!resumeText || typeof resumeText !== 'string' || resumeText.trim().length < MIN_RESUME_LENGTH) {
    throw new AppError('Resume text is missing or too short to analyze.', 400);
  }

  if (resumeText.length > MAX_RESUME_LENGTH) {
    throw new AppError('Resume text is too long to analyze.', 400);
  }

  if (jobDescription && jobDescription.length > MAX_JOB_DESCRIPTION_LENGTH) {
    throw new AppError('Job description is too long to analyze.', 400);
  }

  const analysis = await analyzeResume({ resumeText, jobDescription });

  res.json({ success: true, data: analysis });
});