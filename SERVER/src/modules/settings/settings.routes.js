import express from "express";
import * as SettingsController from "./settings.controller.js";
import { protect } from "../../middleware/auth.middleware.js";
import adminOnly from "../../middleware/admin.middleware.js";

const router = express.Router();

// Public — get site settings (for frontend meta tags, logos etc.)
router.get("/", SettingsController.getSettings);

// Admin only — update settings
router.put("/", protect, adminOnly, SettingsController.updateSettings);

export default router;
