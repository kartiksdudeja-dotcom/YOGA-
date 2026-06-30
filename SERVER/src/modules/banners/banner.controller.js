import * as BannerService from "./banner.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import ApiError from "../../utils/ApiError.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../../utils/cloudinary.js";

// POST /api/v1/banners — admin only
export const createBanner = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, "Banner image is required");

  const { url, cloudinaryId } = await uploadToCloudinary(req.file.buffer, "trikaya/banners");
  const { title, subtitle, ctaText, ctaLink, position, displayOrder, isActive, startDate, endDate } = req.body;

  const banner = await BannerService.createBanner({
    title,
    subtitle,
    ctaText,
    ctaLink,
    position,
    displayOrder,
    isActive,
    startDate,
    endDate,
    image: { url, cloudinaryId, alt: title },
    createdBy: req.founder?.id,
  });

  res.status(201).json(new ApiResponse(201, "Banner created", banner));
});

// GET /api/v1/banners — public (active, optionally filtered by position)
export const getBanners = asyncHandler(async (req, res) => {
  const { position } = req.query;
  const banners = await BannerService.getBanners(position);
  res.json(new ApiResponse(200, "Banners fetched", banners));
});

// GET /api/v1/banners/all — admin only (all banners including inactive)
export const getAllBanners = asyncHandler(async (req, res) => {
  const banners = await BannerService.getAllBanners();
  res.json(new ApiResponse(200, "All banners fetched", banners));
});

// GET /api/v1/banners/:id
export const getBanner = asyncHandler(async (req, res) => {
  const banner = await BannerService.getBannerById(req.params.id);
  if (!banner || banner.isDeleted) throw new ApiError(404, "Banner not found");
  res.json(new ApiResponse(200, "Banner fetched", banner));
});

// PUT /api/v1/banners/:id — admin only
export const updateBanner = asyncHandler(async (req, res) => {
  let updateData = { ...req.body };

  if (req.file) {
    // Upload new image
    const { url, cloudinaryId } = await uploadToCloudinary(req.file.buffer, "trikaya/banners");
    // Delete old image from Cloudinary
    const existing = await BannerService.getBannerById(req.params.id);
    if (existing?.image?.cloudinaryId) {
      await deleteFromCloudinary(existing.image.cloudinaryId);
    }
    updateData.image = { url, cloudinaryId, alt: req.body.title || existing.title };
  }

  const banner = await BannerService.updateBanner(req.params.id, updateData);
  res.json(new ApiResponse(200, "Banner updated", banner));
});

// DELETE /api/v1/banners/:id — admin only (soft delete + Cloudinary cleanup)
export const deleteBanner = asyncHandler(async (req, res) => {
  const banner = await BannerService.getBannerById(req.params.id);
  if (!banner || banner.isDeleted) throw new ApiError(404, "Banner not found");

  if (banner.image?.cloudinaryId) {
    await deleteFromCloudinary(banner.image.cloudinaryId);
  }

  await BannerService.deleteBanner(req.params.id);
  res.json(new ApiResponse(200, "Banner deleted"));
});
