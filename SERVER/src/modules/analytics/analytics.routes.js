import express from "express";
import * as AnalyticsController from "./analytics.controller.js";
import { protect } from "../../middleware/auth.middleware.js";
import adminOnly from "../../middleware/admin.middleware.js";

const router = express.Router();

// All analytics routes require authentication + admin
router.use(protect, adminOnly);

router.get("/",                  AnalyticsController.getFullAnalytics);
router.get("/blog-views",        AnalyticsController.getBlogViews);
router.get("/top-blogs",         AnalyticsController.getTopBlogs);
router.get("/top-health",        AnalyticsController.getTopHealth);
router.get("/contact-trend",     AnalyticsController.getContactTrend);
router.get("/subscriber-growth", AnalyticsController.getSubscriberGrowth);
router.get("/content-summary",   AnalyticsController.getContentSummary);

export default router;
