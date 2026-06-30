import express from "express";
import * as BannerController from "./banner.controller.js";
import { protect } from "../../middleware/auth.middleware.js";
import adminOnly from "../../middleware/admin.middleware.js";
import upload from "../../middleware/upload.middleware.js";

const router = express.Router();

// Public — get active banners (optionally by position)
router.get("/",           BannerController.getBanners);
router.get("/:id",        BannerController.getBanner);

// Admin only
router.get("/admin/all",  protect, adminOnly, BannerController.getAllBanners);
router.post("/",          protect, adminOnly, upload.single("image"), BannerController.createBanner);
router.put("/:id",        protect, adminOnly, upload.single("image"), BannerController.updateBanner);
router.delete("/:id",     protect, adminOnly, BannerController.deleteBanner);

export default router;
