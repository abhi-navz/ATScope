// Wraps an async Express route handler so any thrown/rejected error is
// automatically forwarded to next(), landing in errorHandler.js instead
// of crashing the process or requiring try/catch in every controller.
export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
