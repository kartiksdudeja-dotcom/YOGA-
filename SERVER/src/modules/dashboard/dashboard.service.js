import mongoose from "mongoose";
import Blog from "../blogs/blog.model.js";
import HealthCondition from "../health/health.model.js";
import Contact from "../contact/contact.model.js";
import Newsletter from "../newsletter/newsletter.model.js";
import YogaPose from "../yoga/yoga.model.js";
import Gallery from "../gallery/gallery.model.js";
import Video from "../videos/video.model.js";
import Event from "../events/event.model.js";
import Testimonial from "../testimonials/testimonial.model.js";

// ─── Main Statistics ──────────────────────────────────────────────────────────
export const getStats = async () => {
  const [
    totalBlogs,
    publishedBlogs,
    totalHealth,
    totalYoga,
    totalGallery,
    totalVideos,
    totalEvents,
    upcomingEvents,
    totalTestimonials,
    approvedTestimonials,
    totalContacts,
    newContacts,
    totalSubscribers,
    activeSubscribers,
  ] = await Promise.all([
    Blog.countDocuments(),
    Blog.countDocuments({ status: "published" }),
    HealthCondition.countDocuments({ isDeleted: false }),
    YogaPose.countDocuments({ isDeleted: false }),
    Gallery.countDocuments(),
    Video.countDocuments({ isDeleted: false }),
    Event.countDocuments({ isDeleted: false }),
    Event.countDocuments({ isDeleted: false, date: { $gte: new Date() } }),
    Testimonial.countDocuments({ isDeleted: false }),
    Testimonial.countDocuments({ isDeleted: false, isApproved: true }),
    Contact.countDocuments({ isDeleted: false }),
    Contact.countDocuments({ isDeleted: false, status: "New" }),
    Newsletter.countDocuments({ isDeleted: false }),
    Newsletter.countDocuments({ isDeleted: false, isSubscribed: true }),
  ]);

  return {
    blogs: { total: totalBlogs, published: publishedBlogs, drafts: totalBlogs - publishedBlogs },
    health: { total: totalHealth },
    yoga: { total: totalYoga },
    gallery: { total: totalGallery },
    videos: { total: totalVideos },
    events: { total: totalEvents, upcoming: upcomingEvents },
    testimonials: { total: totalTestimonials, approved: approvedTestimonials, pending: totalTestimonials - approvedTestimonials },
    contacts: { total: totalContacts, new: newContacts },
    newsletter: { total: totalSubscribers, active: activeSubscribers },
  };
};

// ─── Latest Blogs ─────────────────────────────────────────────────────────────
export const getLatestBlogs = async (limit = 5) => {
  return await Blog.find({ status: "published" })
    .sort({ createdAt: -1 })
    .limit(limit)
    .select("title slug coverImage category views createdAt");
};

// ─── Latest Contacts ──────────────────────────────────────────────────────────
export const getLatestContacts = async (limit = 5) => {
  return await Contact.find({ isDeleted: false })
    .sort({ createdAt: -1 })
    .limit(limit)
    .select("name email subject status createdAt");
};

// ─── Most Viewed Blog ─────────────────────────────────────────────────────────
export const getMostViewedBlog = async () => {
  return await Blog.findOne({ status: "published" })
    .sort({ views: -1 })
    .select("title slug coverImage views category createdAt");
};

// ─── Most Viewed Health Condition ─────────────────────────────────────────────
export const getMostViewedHealth = async () => {
  return await HealthCondition.findOne({ isDeleted: false })
    .sort({ views: -1 })
    .select("name slug image views category createdAt")
    .populate("category", "name");
};

// ─── Upcoming Events ─────────────────────────────────────────────────────────
export const getUpcomingEvents = async (limit = 3) => {
  return await Event.find({ isDeleted: false, date: { $gte: new Date() } })
    .sort({ date: 1 })
    .limit(limit)
    .select("title date location status");
};

// ─── Newsletter Growth (last 6 months) ────────────────────────────────────────
export const getNewsletterGrowth = async () => {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  return await Newsletter.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo }, isDeleted: false } },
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

// ─── Contact Status Breakdown ─────────────────────────────────────────────────
export const getContactBreakdown = async () => {
  return await Contact.aggregate([
    { $match: { isDeleted: false } },
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);
};
