import * as YogaService from "./yoga.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import { uploadToCloudinary } from "../../utils/cloudinary.js";
import generateSlug from "../../utils/generateSlug.js";

const normalizeYoutubeLinks = (body) => {
  if (body.youtubeLinks) {
    return Array.isArray(body.youtubeLinks)
      ? body.youtubeLinks.filter(Boolean)
      : [body.youtubeLinks].filter(Boolean);
  }
  if (body.youtubeLink) {
    return [body.youtubeLink].filter(Boolean);
  }
  return [];
};

export const createYogaPose = asyncHandler(async (req, res) => {
  let coverImage = req.body.coverImage;

  if (req.file) {
    const result = await uploadToCloudinary(req.file.buffer, "trikaya/yoga");
    coverImage = result.url;
  }

  const yoga = await YogaService.createYogaPose({
    ...req.body,
    slug: generateSlug(
      req.body.name || req.body.englishName || req.body.poseType || "yoga-pose",
    ),
    coverImage,
    youtubeLinks: normalizeYoutubeLinks(req.body),
  });
  res.status(201).json(new ApiResponse(201, "Yoga Pose Created", yoga));
});

export const getYogaPoses = asyncHandler(async (req, res) => {
  const yogaPoses = await YogaService.getYogaPoses();
  res.json(new ApiResponse(200, "Yoga Poses fetched successfully", yogaPoses));
});

export const getYogaPose = asyncHandler(async (req, res) => {
  const yoga = await YogaService.getYogaPoseById(req.params.id);
  res.json(new ApiResponse(200, "Yoga Pose fetched successfully", yoga));
});

export const updateYogaPose = asyncHandler(async (req, res) => {
  const updateData = {
    ...req.body,
    slug: generateSlug(
      req.body.name || req.body.englishName || req.body.poseType || "yoga-pose",
    ),
    youtubeLinks: normalizeYoutubeLinks(req.body),
  };

  if (req.file) {
    const result = await uploadToCloudinary(req.file.buffer, "trikaya/yoga");
    updateData.coverImage = result.url;
  }

  const yoga = await YogaService.updateYogaPose(req.params.id, updateData);
  res.json(new ApiResponse(200, "Updated Successfully", yoga));
});

export const deleteYogaPose = asyncHandler(async (req, res) => {
  await YogaService.deleteYogaPose(req.params.id);
  res.json(new ApiResponse(200, "Deleted Successfully"));
});
