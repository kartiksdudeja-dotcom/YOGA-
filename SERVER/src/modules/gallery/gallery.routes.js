import express from "express";
import upload from "../../middleware/upload.middleware.js";
import * as GalleryController from "./gallery.controller.js";
import { protect } from "../../middleware/auth.middleware.js";

const router = express.Router();

// Public
router.get("/",    GalleryController.getGalleries);
router.get("/:id", GalleryController.getGallery);

// Protected
router.post(
    "/",
    protect,
    upload.single("image"),
    GalleryController.createGallery
);

router.post(
    "/:id/images",
    protect,
    upload.single("image"),
    GalleryController.addImageToGallery
);

router.put("/:id",    protect, GalleryController.updateGallery);
router.delete("/:id", protect, GalleryController.deleteGallery);

export default router;
