import express from "express";
import * as DashboardController from "./dashboard.controller.js";
import { protect } from "../../middleware/auth.middleware.js";
import adminOnly from "../../middleware/admin.middleware.js";

const router = express.Router();

// All dashboard routes require authentication
router.use(protect, adminOnly);

router.get("/",                  DashboardController.getFullDashboard);
router.get("/stats",             DashboardController.getStats);
router.get("/latest-blogs",      DashboardController.getLatestBlogs);
router.get("/latest-contacts",   DashboardController.getLatestContacts);
router.get("/most-viewed-blog",  DashboardController.getMostViewedBlog);
router.get("/most-viewed-health",DashboardController.getMostViewedHealth);
router.get("/upcoming-events",   DashboardController.getUpcomingEvents);
router.get("/newsletter-growth", DashboardController.getNewsletterGrowth);
router.get("/contact-breakdown", DashboardController.getContactBreakdown);

export default router;
