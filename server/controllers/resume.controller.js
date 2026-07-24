import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../middleware/errorHandler.js';
import { extractTextFromPdf } from '../services/pdf.service.js';

// POST /api/resume/upload
// Accepts a single PDF under the "resume" field, parses it, and returns
// the extracted text + basic metadata. No file or text is persisted —
// the frontend hangs onto the extracted text and sends it back in
// Phase 4's /analyze call.
export const uploadAndParseResume = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new AppError('No resume file was uploaded.', 400);
  }

  const { text, pageCount, wordCount } = await extractTextFromPdf(req.file.buffer);

  res.json({
    success: true,
    data: {
      fileName: req.file.originalname,
      pageCount,
      wordCount,
      extractedText: text,
    },
  });
});