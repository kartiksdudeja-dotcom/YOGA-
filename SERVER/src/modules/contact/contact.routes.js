import express from "express";
import * as ContactController from "./contact.controller.js";
import { protect } from "../../middleware/auth.middleware.js";
import adminOnly from "../../middleware/admin.middleware.js";
import { createContactValidation, updateContactValidation } from "../../validations/contact.validation.js";

const router = express.Router();

// Public — anyone can submit a contact form
router.post("/", createContactValidation, ContactController.createContact);

// Protected — admin only
router.get("/",     protect, adminOnly, ContactController.getContacts);
router.get("/:id",  protect, adminOnly, ContactController.getContact);
router.put("/:id",  protect, adminOnly, updateContactValidation, ContactController.updateContact);
router.delete("/:id", protect, adminOnly, ContactController.deleteContact);

export default router;
