import express from "express";
import upload from "../middleware/upload.middleware.js";
import { uploadImage, uploadImages, deleteImage } from "../controllers/upload.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// All upload routes require authentication
router.use(protect);

// Single image upload  — field name: "image"
router.post("/image",  upload.single("image"),   uploadImage);

// Multiple images      — field name: "images" (max 10)
router.post("/images", upload.array("images", 10), uploadImages);

// Delete from Cloudinary
router.delete("/", deleteImage);

export default router;
