export const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;

  res.status(status)
    .type(status === 429 ? 'application/problem+json' : 'application/json')
    .json({
      success: false,
      message: err.message || 'Internal Server Error',
      detail: err.detail || err.message || 'Internal Server Error',
      details: err.details || null,
      errors: Array.isArray(err.details) ? err.details : undefined,
      requestId: req.id || null,
    });
};