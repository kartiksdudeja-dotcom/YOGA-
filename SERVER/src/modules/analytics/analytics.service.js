import mongoose from "mongoose";
import Blog from "../blogs/blog.model.js";
import HealthCondition from "../health/health.model.js";
import Contact from "../contact/contact.model.js";
import Newsletter from "../newsletter/newsletter.model.js";

// ─── Blog Views Over Time ─────────────────────────────────────────────────────
export const getBlogViewsOverTime = async (days = 30) => {
  const since = new Date();
  since.setDate(since.getDate() - days);

  return await Blog.aggregate([
    { $match: { createdAt: { $gte: since }, status: "published" } },
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
          day: { $dayOfMonth: "$createdAt" },
        },
        totalViews: { $sum: "$views" },
        posts: { $sum: 1 },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1, "_id.day": 1 } },
  ]);
};

// ─── Top Blogs by Views ───────────────────────────────────────────────────────
export const getTopBlogs = async (limit = 10) => {
  return await Blog.find({ status: "published" })
    .sort({ views: -1 })
    .limit(limit)
    .select("title slug views category createdAt");
};

// ─── Top Health Conditions by Views ──────────────────────────────────────────
export const getTopHealthConditions = async (limit = 10) => {
  return await HealthCondition.find({ isDeleted: false })
    .sort({ views: -1 })
    .limit(limit)
    .select("name slug views category createdAt")
    .populate("category", "name");
};

// ─── Contact Sources by Month ─────────────────────────────────────────────────
export const getContactTrend = async (months = 6) => {
  const since = new Date();
  since.setMonth(since.getMonth() - months);

  return await Contact.aggregate([
    { $match: { createdAt: { $gte: since }, isDeleted: false } },
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
        },
        count: { $sum: 1 },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);
};

// ─── Newsletter Subscriber Growth ─────────────────────────────────────────────
export const getSubscriberGrowth = async (months = 6) => {
  const since = new Date();
  since.setMonth(since.getMonth() - months);

  return await Newsletter.aggregate([
    { $match: { createdAt: { $gte: since }, isDeleted: false } },
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
        },
        newSubscribers: { $sum: 1 },
        unsubscribed: {
          $sum: { $cond: [{ $eq: ["$isSubscribed", false] }, 1, 0] },
        },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);
};

// ─── Content Summary ──────────────────────────────────────────────────────────
export const getContentSummary = async () => {
  const [blogsByCategory, healthByCategory] = await Promise.all([
    Blog.aggregate([
      { $match: { status: "published" } },
      { $group: { _id: "$category", count: { $sum: 1 }, totalViews: { $sum: "$views" } } },
      { $sort: { count: -1 } },
    ]),
    HealthCondition.aggregate([
      { $match: { isDeleted: false } },
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
  ]);

  return { blogsByCategory, healthByCategory };
};
