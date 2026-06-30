import express from "express";
import * as FAQController from "./faq.controller.js";
import { protect } from "../../middleware/auth.middleware.js";
import adminOnly from "../../middleware/admin.middleware.js";

const router = express.Router();

// Public
router.get("/",     FAQController.getFAQs);
router.get("/:id",  FAQController.getFAQ);

// Admin only
router.get("/admin/all", protect, adminOnly, FAQController.getAllFAQs);
router.post("/",         protect, adminOnly, FAQController.createFAQ);
router.put("/:id",       protect, adminOnly, FAQController.updateFAQ);
router.delete("/:id",    protect, adminOnly, FAQController.deleteFAQ);

export default router;
