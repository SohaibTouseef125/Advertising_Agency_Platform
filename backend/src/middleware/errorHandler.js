const createHttpError = require('http-errors');

// Error handler middleware
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Internal Server Error';

  // Log error in development
  if (process.env.NODE_ENV === 'development') {
    console.error('Error:', err);
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    },
  });
};

// 404 handler
const notFoundHandler = (req, res, next) => {
  next(createHttpError(404, `Route not found: ${req.originalUrl}`));
};

module.exports = { errorHandler, notFoundHandler };
