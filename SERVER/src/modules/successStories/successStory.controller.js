import * as StoryService from "./successStory.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import ApiError from "../../utils/ApiError.js";
import { uploadToCloudinary } from "../../utils/cloudinary.js";

// POST /api/v1/success-stories — admin only
export const createStory = asyncHandler(async (req, res) => {
  let imageData = {};

  if (req.files?.profileImage?.[0]) {
    const { url, cloudinaryId } = await uploadToCloudinary(req.files.profileImage[0].buffer, "trikaya/stories");
    imageData.profileImage = url;
    imageData["cloudinaryIds.profile"] = cloudinaryId;
  }
  if (req.files?.beforeImage?.[0]) {
    const { url, cloudinaryId } = await uploadToCloudinary(req.files.beforeImage[0].buffer, "trikaya/stories/before");
    imageData.beforeImage = url;
    imageData["cloudinaryIds.before"] = cloudinaryId;
  }
  if (req.files?.afterImage?.[0]) {
    const { url, cloudinaryId } = await uploadToCloudinary(req.files.afterImage[0].buffer, "trikaya/stories/after");
    imageData.afterImage = url;
    imageData["cloudinaryIds.after"] = cloudinaryId;
  }

  const story = await StoryService.createStory({
    ...req.body,
    ...imageData,
    submittedBy: req.founder?.id,
  });

  res.status(201).json(new ApiResponse(201, "Success story created", story));
});

// GET /api/v1/success-stories — public (approved only)
export const getStories = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.condition) filter.condition = new RegExp(req.query.condition, "i");
  const stories = await StoryService.getStories(filter);
  res.json(new ApiResponse(200, "Success stories fetched", stories));
});

// GET /api/v1/success-stories/all — admin only
export const getAllStories = asyncHandler(async (req, res) => {
  const stories = await StoryService.getAllStories();
  res.json(new ApiResponse(200, "All success stories fetched", stories));
});

// GET /api/v1/success-stories/:id
export const getStory = asyncHandler(async (req, res) => {
  const story = await StoryService.getStoryById(req.params.id);
  if (!story || story.isDeleted) throw new ApiError(404, "Story not found");
  await StoryService.incrementViews(req.params.id);
  res.json(new ApiResponse(200, "Story fetched", story));
});

// PUT /api/v1/success-stories/:id — admin only
export const updateStory = asyncHandler(async (req, res) => {
  const story = await StoryService.updateStory(req.params.id, req.body);
  res.json(new ApiResponse(200, "Story updated", story));
});

// PATCH /api/v1/success-stories/:id/approve — admin only
export const approveStory = asyncHandler(async (req, res) => {
  const story = await StoryService.approveStory(req.params.id);
  res.json(new ApiResponse(200, "Story approved and published", story));
});

// DELETE /api/v1/success-stories/:id — admin only
export const deleteStory = asyncHandler(async (req, res) => {
  await StoryService.deleteStory(req.params.id);
  res.json(new ApiResponse(200, "Story deleted"));
});
