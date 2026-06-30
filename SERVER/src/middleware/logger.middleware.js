import logger from "../utils/logger.js";

/**
 * HTTP request logger middleware.
 * Logs method, URL, status and response time to file and console.
 */
const requestLogger = (req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    const logMsg = `${req.method} ${req.originalUrl} → ${res.statusCode} [${duration}ms] | IP: ${req.ip}`;

    if (res.statusCode >= 500) {
      logger.error(logMsg);
    } else if (res.statusCode >= 400) {
      logger.warn(logMsg);
    } else {
      logger.info(logMsg);
    }
  });

  next();
};

export default requestLogger;
