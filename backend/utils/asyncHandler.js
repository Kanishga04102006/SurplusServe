/**
 * asyncHandler
 * Wraps async route handlers to avoid repetitive try/catch blocks.
 * Passes any thrown error to Express's next() error middleware.
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
