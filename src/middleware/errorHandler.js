/**
 * Global Error Handler Middleware
 */
module.exports = (err, req, res, next) => {
  // Log the error stack in development environment
  if (process.env.NODE_ENV !== 'test') {
    console.error(err.stack);
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
};
