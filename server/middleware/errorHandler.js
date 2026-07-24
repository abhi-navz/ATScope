// Custom error class so services can throw errors with an intentional
// HTTP status code attached, instead of every layer guessing one.
export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // distinguishes "expected" errors from bugs
  }
}

// Express recognizes this as an error handler because it has 4 args.
// Must be registered LAST, after all routes.
export function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : 'Something went wrong on our end. Please try again.';

  if (!err.isOperational) {
    // Log full detail server-side for unexpected errors; never leak
    // stack traces or internals to the client.
    console.error('Unexpected error:', err);
  }

  res.status(statusCode).json({
    success: false,
    error: message,
  });
}

// Catches requests to routes that don't exist.
export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    error: `Route ${req.originalUrl} not found`,
  });
}
