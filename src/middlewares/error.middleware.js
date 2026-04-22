export const errorMiddleware = (error, _req, res, _next) => {
  const statusCode = error.statusCode || 500;
  const message = error.message || 'Error interno del servidor';

  if (statusCode >= 500) {
    console.error('❌ Internal error:', error);
  }

  return res.status(statusCode).json({
    ok: false,
    message,
  });
};