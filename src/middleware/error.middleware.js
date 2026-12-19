function notFound(req, res, _next) {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
}

function errorHandler(err, _req, res, _next) {
  let status = err.statusCode || 500;
  let message = err.message || "Internal server error";
  if (err.code === 11000) {
    status = 409;
    message = "A record with this value already exists";
  }
  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors).map((item) => item.message).join(", ");
  }
  if (err.name === "CastError") {
    status = 400;
    message = "Invalid resource ID";
  }
  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== "production" ? { stack: err.stack } : {})
  });
}

module.exports = { notFound, errorHandler };
