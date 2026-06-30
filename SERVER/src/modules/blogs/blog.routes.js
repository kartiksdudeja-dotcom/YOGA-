import express from "express";
import * as BlogController from "./blog.controller.js";
import { protect } from "../../middleware/auth.middleware.js";
import upload from "../../middleware/upload.middleware.js";

const router = express.Router();

// Public routes
router.get("/",    BlogController.getBlogs);
router.get("/:id", BlogController.getBlog);

// Protected routes
router.post(
    "/",
    protect,
    upload.single("coverImage"),
    BlogController.createBlog
);

router.put(
    "/:id",
    protect,
    upload.single("coverImage"),
    BlogController.updateBlog
);

router.delete("/:id", protect, BlogController.deleteBlog);

export default router;
