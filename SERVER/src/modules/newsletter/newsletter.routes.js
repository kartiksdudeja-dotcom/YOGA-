import express from "express";
import * as NewsletterController from "./newsletter.controller.js";
import { protect } from "../../middleware/auth.middleware.js";
import adminOnly from "../../middleware/admin.middleware.js";
import { subscribeValidation } from "../../validations/newsletter.validation.js";

const router = express.Router();

// Public routes
router.post("/subscribe",   subscribeValidation, NewsletterController.subscribe);
router.post("/unsubscribe", NewsletterController.unsubscribe);

// Admin-only routes
router.get("/",         protect, adminOnly, NewsletterController.getSubscribers);
router.delete("/:id",   protect, adminOnly, NewsletterController.deleteSubscriber);

export default router;
