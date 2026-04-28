const AppError = require("../utils/AppError");

const notFound = (req, _res, next) => {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
};

const errorHandler = (error, _req, res, _next) => {
  const statusCode = error.statusCode || 500;
  const message =
    error.name === "JsonWebTokenError"
      ? "Invalid authentication token"
      : error.name === "TokenExpiredError"
        ? "Authentication token expired"
        : error.message || "Internal server error";

  if (process.env.NODE_ENV !== "production") {
    console.error(error);
  }

  res.status(statusCode).json({
    status: "error",
    message,
  });
};

module.exports = {
  notFound,
  errorHandler,
};
