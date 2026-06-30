import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./config/database.js";
import logger from "./utils/logger.js";

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || "development";

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      logger.info(`Server started on port ${PORT}`);
      console.log(`
╔══════════════════════════════════════════╗
║       🧘 Trikaya Yoga API Server         ║
╠══════════════════════════════════════════╣
║  Status  : ✅ Running                    ║
║  Port    : ${PORT}                            ║
║  Env     : ${NODE_ENV.padEnd(10)}                 ║
║  URL     : http://localhost:${PORT}        ║
╠══════════════════════════════════════════╣
║  Endpoints available:                    ║
║  GET  /api/v1/health-check               ║
║  POST /api/v1/auth/login                 ║
║  POST /api/v1/newsletter/subscribe       ║
║  POST /api/v1/contact                    ║
║  POST /api/v1/appointments               ║
╚══════════════════════════════════════════╝
      `);
    });
  } catch (err) {
    logger.error(`Failed to start server: ${err.message}`);
    process.exit(1);
  }
};

// ─── Graceful Shutdown ────────────────────────────────────────────────────────
process.on("SIGTERM", () => {
  logger.info("SIGTERM received. Shutting down gracefully...");
  process.exit(0);
});

process.on("unhandledRejection", (err) => {
  logger.error(`Unhandled Rejection: ${err.message}`);
  process.exit(1);
});

process.on("uncaughtException", (err) => {
  logger.error(`Uncaught Exception: ${err.message}`);
  process.exit(1);
});

startServer();