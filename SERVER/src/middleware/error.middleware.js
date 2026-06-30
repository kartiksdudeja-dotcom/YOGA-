const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const isProduction = process.env.NODE_ENV === "production";

  // Log full error in development
  if (!isProduction) {
    console.error(`[ERROR] ${err.message}`);
    if (err.stack) console.error(err.stack);
  }

  res.status(statusCode).json({
    success: false,
    statusCode,
    message: err.message || "Internal Server Error",
    // Only expose stack trace in development
    ...(isProduction ? {} : { stack: err.stack }),
  });
};

export default errorHandler;
