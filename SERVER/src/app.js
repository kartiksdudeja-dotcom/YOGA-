import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

// ─── Routes ───────────────────────────────────────────────────────────────────
import authRoutes from "./modules/auth/auth.routes.js";
import uploadRoutes from "./routes/upload.routes.js";
import blogRoutes from "./modules/blogs/blog.routes.js";
import categoryRoutes from "./modules/categories/category.routes.js";
import healthRoutes from "./modules/health/health.routes.js";
import yogaRoutes from "./modules/yoga/yoga.routes.js";
import galleryRoutes from "./modules/gallery/gallery.routes.js";
import videoRoutes from "./modules/videos/video.routes.js";
import eventRoutes from "./modules/events/event.routes.js";
import testimonialRoutes from "./modules/testimonials/testimonial.routes.js";
import contactRoutes from "./modules/contact/contact.routes.js";
import newsletterRoutes from "./modules/newsletter/newsletter.routes.js";
import settingsRoutes from "./modules/settings/settings.routes.js";
import dashboardRoutes from "./modules/dashboard/dashboard.routes.js";
import analyticsRoutes from "./modules/analytics/analytics.routes.js";
import appointmentRoutes from "./modules/appointments/appointment.routes.js";
import faqRoutes from "./modules/faq/faq.routes.js";
import bannerRoutes from "./modules/banners/banner.routes.js";
import successStoryRoutes from "./modules/successStories/successStory.routes.js";

// ─── Middleware ───────────────────────────────────────────────────────────────
import errorHandler from "./middleware/error.middleware.js";
import requestLogger from "./middleware/logger.middleware.js";

const app = express();

// ─── Security Headers ─────────────────────────────────────────────────────────
app.use(helmet());

// ─── CORS ─────────────────────────────────────────────────────────────────────
const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:3000",
  "http://localhost:5173",
  "https://yoga-livid-chi.vercel.app",
  "https://www.yoga-livid-chi.vercel.app",
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// ─── Rate Limiters ────────────────────────────────────────────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many auth attempts. Please try again in 15 minutes.",
  },
});

const newsletterLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many newsletter requests. Please wait and try again later.",
  },
});

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many contact submissions. Please try again later.",
  },
});

const appointmentLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many appointment requests. Please try again later.",
  },
});

app.use(globalLimiter);

// ─── Body Parsers ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());
app.use(compression());

// ─── HTTP Request Logger ──────────────────────────────────────────────────────
if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
  app.use(requestLogger);
}

// ─── Health Check (public, no rate limit) ─────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 Trikaya Yoga API is running",
    version: "1.0.0",
    env: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/v1/health-check", (req, res) => {
  res.json({
    success: true,
    status: "OK",
    uptime: `${Math.floor(process.uptime())}s`,
  });
});

// ─── API Routes ───────────────────────────────────────────────────────────────
// Auth (strict limiter)
app.use("/api/v1/auth", authLimiter, authRoutes);

// Upload
app.use("/api/v1/upload", uploadRoutes);

// CRM Modules
app.use("/api/v1/blogs", blogRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/yoga", yogaRoutes);
app.use("/api/v1/gallery", galleryRoutes);
app.use("/api/v1/videos", videoRoutes);
app.use("/api/v1/events", eventRoutes);
app.use("/api/v1/testimonials", testimonialRoutes);

// Public-facing with form limiters
app.use("/api/v1/contact", contactLimiter, contactRoutes);
app.use("/api/v1/newsletter", newsletterLimiter, newsletterRoutes);
app.use("/api/v1/appointments", appointmentLimiter, appointmentRoutes);

// Site config
app.use("/api/v1/settings", settingsRoutes);
app.use("/api/v1/banners", bannerRoutes);
app.use("/api/v1/faq", faqRoutes);

// Community
app.use("/api/v1/success-stories", successStoryRoutes);

// Admin-only
app.use("/api/v1/dashboard", dashboardRoutes);
app.use("/api/v1/analytics", analyticsRoutes);

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use(errorHandler);

export default app;
