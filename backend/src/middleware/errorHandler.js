// Global error handler middleware
const errorHandler = (err, req, res, next) => {
  console.error('[Error]', {
    message: err.message,
    stack: err.stack,
    url: req.originalUrl,
    method: req.method,
  });

  // Handle PostgreSQL errors
  if (err.code === '23505') {
    // Unique constraint violation
    return res.status(409).json({
      error: 'Duplicate entry. This driver has already bid on this trip.',
      code: 'DUPLICATE_BID',
    });
  }

  if (err.code === '23503') {
    // Foreign key violation
    return res.status(400).json({
      error: 'Referenced resource not found.',
      code: 'INVALID_REFERENCE',
    });
  }

  // Default error response
  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(status).json({
    error: message,
    code: err.code || 'INTERNAL_ERROR',
  });
};

module.exports = errorHandler;
