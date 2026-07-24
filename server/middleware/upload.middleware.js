import multer from 'multer';
import { env } from '../config/env.js';
import { AppError } from './errorHandler.js';

// Memory storage: we only need the buffer long enough to parse it with
// pdf-parse, then it's discarded. No files ever touch disk, which fits
// the "no database, no history" constraint of this project.
const storage = multer.memoryStorage();

function fileFilter(req, file, cb) {
  if (file.mimetype !== 'application/pdf') {
    return cb(new AppError('Only PDF files are supported.', 400));
  }
  cb(null, true);
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: env.maxUploadSizeMb * 1024 * 1024,
  },
}).single('resume');

/**
 * Wraps multer's callback-based middleware so its errors (wrong file
 * type, file too large, no file at all) flow into our centralized
 * errorHandler as AppErrors instead of crashing or leaking multer's
 * raw error shape to the client.
 */
export function handleResumeUpload(req, res, next) {
  upload(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return next(new AppError(`File is too large. Max size is ${env.maxUploadSizeMb}MB.`, 400));
      }
      return next(new AppError(err.message, 400));
    }
    if (err) {
      return next(err);
    }
    next();
  });
}