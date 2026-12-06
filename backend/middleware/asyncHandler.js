// Express 4 does not catch rejected promises from async handlers.
// Wrapping them forwards errors to errorHandler instead of crashing the process.
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
