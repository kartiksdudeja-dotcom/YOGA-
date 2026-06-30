import * as GalleryService from "./gallery.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import ApiError from "../../utils/ApiError.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../../utils/cloudinary.js";

// ─── Create / Upload Image ────────────────────────────────────────────────────
export const createGallery = asyncHandler(async (req, res) => {
    if (!req.file) throw new ApiError(400, "Image file is required.");

    const { title, category, description, featured, status } = req.body;

    // Upload to Cloudinary
    const { url, cloudinaryId } = await uploadToCloudinary(
        req.file.buffer,
        "trikaya/gallery"
    );

    const gallery = await GalleryService.createGallery({
        title,
        category,
        description,
        featured,
        status,
        images: [{ url, cloudinaryId, alt: title }],
        uploadedBy: req.founder?.name || "Admin",
    });

    res.status(201).json(new ApiResponse(201, "Image uploaded successfully", gallery));
});

// ─── Add Extra Image to Existing Gallery Item ─────────────────────────────────
export const addImageToGallery = asyncHandler(async (req, res) => {
    if (!req.file) throw new ApiError(400, "Image file is required.");

    const gallery = await GalleryService.getGalleryById(req.params.id);
    if (!gallery) throw new ApiError(404, "Gallery item not found.");

    const { url, cloudinaryId } = await uploadToCloudinary(
        req.file.buffer,
        "trikaya/gallery"
    );

    gallery.images.push({ url, cloudinaryId, alt: req.body.alt || gallery.title });
    await gallery.save();

    res.json(new ApiResponse(200, "Image added to gallery", gallery));
});

// ─── Get All ──────────────────────────────────────────────────────────────────
export const getGalleries = asyncHandler(async (req, res) => {
    const galleries = await GalleryService.getGalleries();
    res.json(new ApiResponse(200, "Galleries fetched successfully", galleries));
});

// ─── Get One ──────────────────────────────────────────────────────────────────
export const getGallery = asyncHandler(async (req, res) => {
    const gallery = await GalleryService.getGalleryById(req.params.id);
    if (!gallery) throw new ApiError(404, "Gallery item not found.");
    res.json(new ApiResponse(200, "Gallery fetched successfully", gallery));
});

// ─── Update Metadata ──────────────────────────────────────────────────────────
export const updateGallery = asyncHandler(async (req, res) => {
    const gallery = await GalleryService.updateGallery(req.params.id, req.body);
    if (!gallery) throw new ApiError(404, "Gallery item not found.");
    res.json(new ApiResponse(200, "Updated Successfully", gallery));
});

// ─── Delete Gallery Item (removes all Cloudinary assets too) ─────────────────
export const deleteGallery = asyncHandler(async (req, res) => {
    const gallery = await GalleryService.getGalleryById(req.params.id);
    if (!gallery) throw new ApiError(404, "Gallery item not found.");

    // Remove each image from Cloudinary
    for (const img of gallery.images) {
        if (img.cloudinaryId) {
            await deleteFromCloudinary(img.cloudinaryId);
        }
    }

    await GalleryService.deleteGallery(req.params.id);
    res.json(new ApiResponse(200, "Gallery item and images deleted successfully"));
});
