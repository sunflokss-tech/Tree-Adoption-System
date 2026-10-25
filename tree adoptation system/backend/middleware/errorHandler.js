// Catches any route that doesn't match a known endpoint
export const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Route not found - ${req.originalUrl}`));
};

// Central error handler - keeps error response shape consistent across the API
export const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message || "Something went wrong on the server",
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });
};
