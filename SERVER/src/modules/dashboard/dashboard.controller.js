import * as DashboardService from "./dashboard.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";

// GET /api/v1/dashboard/stats
export const getStats = asyncHandler(async (req, res) => {
  const stats = await DashboardService.getStats();
  res.json(new ApiResponse(200, "Dashboard stats fetched", stats));
});

// GET /api/v1/dashboard/latest-blogs
export const getLatestBlogs = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 5;
  const blogs = await DashboardService.getLatestBlogs(limit);
  res.json(new ApiResponse(200, "Latest blogs fetched", blogs));
});

// GET /api/v1/dashboard/latest-contacts
export const getLatestContacts = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 5;
  const contacts = await DashboardService.getLatestContacts(limit);
  res.json(new ApiResponse(200, "Latest contacts fetched", contacts));
});

// GET /api/v1/dashboard/most-viewed-blog
export const getMostViewedBlog = asyncHandler(async (req, res) => {
  const blog = await DashboardService.getMostViewedBlog();
  res.json(new ApiResponse(200, "Most viewed blog fetched", blog));
});

// GET /api/v1/dashboard/most-viewed-health
export const getMostViewedHealth = asyncHandler(async (req, res) => {
  const health = await DashboardService.getMostViewedHealth();
  res.json(new ApiResponse(200, "Most viewed health condition fetched", health));
});

// GET /api/v1/dashboard/upcoming-events
export const getUpcomingEvents = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 3;
  const events = await DashboardService.getUpcomingEvents(limit);
  res.json(new ApiResponse(200, "Upcoming events fetched", events));
});

// GET /api/v1/dashboard/newsletter-growth
export const getNewsletterGrowth = asyncHandler(async (req, res) => {
  const data = await DashboardService.getNewsletterGrowth();
  res.json(new ApiResponse(200, "Newsletter growth data fetched", data));
});

// GET /api/v1/dashboard/contact-breakdown
export const getContactBreakdown = asyncHandler(async (req, res) => {
  const data = await DashboardService.getContactBreakdown();
  res.json(new ApiResponse(200, "Contact breakdown fetched", data));
});

// GET /api/v1/dashboard — full dashboard in one call
export const getFullDashboard = asyncHandler(async (req, res) => {
  const [stats, latestBlogs, latestContacts, mostViewedBlog, mostViewedHealth, upcomingEvents, newsletterGrowth, contactBreakdown] =
    await Promise.all([
      DashboardService.getStats(),
      DashboardService.getLatestBlogs(5),
      DashboardService.getLatestContacts(5),
      DashboardService.getMostViewedBlog(),
      DashboardService.getMostViewedHealth(),
      DashboardService.getUpcomingEvents(3),
      DashboardService.getNewsletterGrowth(),
      DashboardService.getContactBreakdown(),
    ]);

  res.json(
    new ApiResponse(200, "Full dashboard data fetched", {
      stats,
      latestBlogs,
      latestContacts,
      mostViewedBlog,
      mostViewedHealth,
      upcomingEvents,
      newsletterGrowth,
      contactBreakdown,
    })
  );
});
