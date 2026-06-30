import express from "express";
import * as StoryController from "./successStory.controller.js";
import { protect } from "../../middleware/auth.middleware.js";
import adminOnly from "../../middleware/admin.middleware.js";
import upload from "../../middleware/upload.middleware.js";

const router = express.Router();

// Public
router.get("/",    StoryController.getStories);
router.get("/:id", StoryController.getStory);

// Admin only
router.get("/admin/all",       protect, adminOnly, StoryController.getAllStories);
router.post(
  "/",
  protect, adminOnly,
  upload.fields([
    { name: "profileImage", maxCount: 1 },
    { name: "beforeImage",  maxCount: 1 },
    { name: "afterImage",   maxCount: 1 },
  ]),
  StoryController.createStory
);
router.put("/:id",             protect, adminOnly, StoryController.updateStory);
router.patch("/:id/approve",   protect, adminOnly, StoryController.approveStory);
router.delete("/:id",          protect, adminOnly, StoryController.deleteStory);

export default router;
