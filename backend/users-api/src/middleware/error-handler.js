export const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;

  res.status(status).json({
    success: false,
    message: err.message || 'Internal Server Error',
    detail: err.detail || err.message || 'Internal Server Error',
    details: err.details || null,
    requestId: req.id || null,
  });
};