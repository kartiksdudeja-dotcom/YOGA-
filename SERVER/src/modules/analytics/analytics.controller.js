import * as AnalyticsService from "./analytics.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";

// GET /api/v1/analytics/blog-views?days=30
export const getBlogViews = asyncHandler(async (req, res) => {
  const days = parseInt(req.query.days) || 30;
  const data = await AnalyticsService.getBlogViewsOverTime(days);
  res.json(new ApiResponse(200, "Blog views over time", data));
});

// GET /api/v1/analytics/top-blogs?limit=10
export const getTopBlogs = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const data = await AnalyticsService.getTopBlogs(limit);
  res.json(new ApiResponse(200, "Top blogs by views", data));
});

// GET /api/v1/analytics/top-health?limit=10
export const getTopHealth = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const data = await AnalyticsService.getTopHealthConditions(limit);
  res.json(new ApiResponse(200, "Top health conditions by views", data));
});

// GET /api/v1/analytics/contact-trend?months=6
export const getContactTrend = asyncHandler(async (req, res) => {
  const months = parseInt(req.query.months) || 6;
  const data = await AnalyticsService.getContactTrend(months);
  res.json(new ApiResponse(200, "Contact trend", data));
});

// GET /api/v1/analytics/subscriber-growth?months=6
export const getSubscriberGrowth = asyncHandler(async (req, res) => {
  const months = parseInt(req.query.months) || 6;
  const data = await AnalyticsService.getSubscriberGrowth(months);
  res.json(new ApiResponse(200, "Subscriber growth", data));
});

// GET /api/v1/analytics/content-summary
export const getContentSummary = asyncHandler(async (req, res) => {
  const data = await AnalyticsService.getContentSummary();
  res.json(new ApiResponse(200, "Content summary", data));
});

// GET /api/v1/analytics — full analytics in one call
export const getFullAnalytics = asyncHandler(async (req, res) => {
  const [blogViews, topBlogs, topHealth, contactTrend, subscriberGrowth, contentSummary] =
    await Promise.all([
      AnalyticsService.getBlogViewsOverTime(30),
      AnalyticsService.getTopBlogs(10),
      AnalyticsService.getTopHealthConditions(10),
      AnalyticsService.getContactTrend(6),
      AnalyticsService.getSubscriberGrowth(6),
      AnalyticsService.getContentSummary(),
    ]);

  res.json(
    new ApiResponse(200, "Full analytics data", {
      blogViews,
      topBlogs,
      topHealth,
      contactTrend,
      subscriberGrowth,
      contentSummary,
    })
  );
});
