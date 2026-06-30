import * as FAQService from "./faq.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import ApiError from "../../utils/ApiError.js";

// POST /api/v1/faq — admin only
export const createFAQ = asyncHandler(async (req, res) => {
  const faq = await FAQService.createFAQ({ ...req.body, createdBy: req.founder?.id });
  res.status(201).json(new ApiResponse(201, "FAQ created", faq));
});

// GET /api/v1/faq — public (published only), optionally filter by category
export const getFAQs = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  const faqs = await FAQService.getFAQs(filter);
  res.json(new ApiResponse(200, "FAQs fetched", faqs));
});

// GET /api/v1/faq/all — admin only (all including unpublished)
export const getAllFAQs = asyncHandler(async (req, res) => {
  const faqs = await FAQService.getAllFAQs();
  res.json(new ApiResponse(200, "All FAQs fetched", faqs));
});

// GET /api/v1/faq/:id — public
export const getFAQ = asyncHandler(async (req, res) => {
  const faq = await FAQService.getFAQById(req.params.id);
  if (!faq || faq.isDeleted) throw new ApiError(404, "FAQ not found");
  await FAQService.incrementViews(req.params.id);
  res.json(new ApiResponse(200, "FAQ fetched", faq));
});

// PUT /api/v1/faq/:id — admin only
export const updateFAQ = asyncHandler(async (req, res) => {
  const faq = await FAQService.updateFAQ(req.params.id, {
    ...req.body,
    updatedBy: req.founder?.id,
  });
  res.json(new ApiResponse(200, "FAQ updated", faq));
});

// DELETE /api/v1/faq/:id — admin only (soft delete)
export const deleteFAQ = asyncHandler(async (req, res) => {
  await FAQService.deleteFAQ(req.params.id);
  res.json(new ApiResponse(200, "FAQ deleted"));
});
