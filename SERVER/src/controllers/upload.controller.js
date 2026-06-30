import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../utils/cloudinary.js";

/**
 * POST /api/v1/upload/image
 * General-purpose single image upload to Cloudinary.
 * Field name: "image"
 * Optional body: { folder } to specify subfolder
 */
export const uploadImage = asyncHandler(async (req, res) => {
    if (!req.file) throw new ApiError(400, "No image file provided.");

    const folder = req.body.folder || "trikaya/general";
    const { url, cloudinaryId } = await uploadToCloudinary(req.file.buffer, folder);

    res.status(201).json(
        new ApiResponse(201, "Image uploaded successfully", { url, cloudinaryId })
    );
});

/**
 * POST /api/v1/upload/images
 * Multiple image upload (up to 10).
 * Field name: "images"
 */
export const uploadImages = asyncHandler(async (req, res) => {
    if (!req.files || req.files.length === 0) {
        throw new ApiError(400, "No image files provided.");
    }

    const folder = req.body.folder || "trikaya/general";

    const uploadPromises = req.files.map((file) =>
        uploadToCloudinary(file.buffer, folder)
    );

    const results = await Promise.all(uploadPromises);

    res.status(201).json(
        new ApiResponse(201, `${results.length} image(s) uploaded successfully`, results)
    );
});

/**
 * DELETE /api/v1/upload/:cloudinaryId
 * Delete an image from Cloudinary.
 */
export const deleteImage = asyncHandler(async (req, res) => {
    const cloudinaryId = req.query.cloudinaryId || req.body.cloudinaryId;
    if (!cloudinaryId) throw new ApiError(400, "Cloudinary ID is required.");
    
    const decoded = decodeURIComponent(cloudinaryId);
    await deleteFromCloudinary(decoded);

    res.json(new ApiResponse(200, "Image deleted from Cloudinary"));
});
