import * as ContactService from "./contact.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import { protect } from "../../middleware/auth.middleware.js";
import adminOnly from "../../middleware/admin.middleware.js";
import { sendContactNotification } from "../../jobs/newsletter.job.js";

// POST /api/v1/contact — public, anyone can submit
export const createContact = asyncHandler(async (req, res) => {
  const contact = await ContactService.createContact(req.body);

  // Fire admin notification email (non-blocking)
  sendContactNotification({
    name: contact.name,
    email: contact.email,
    subject: contact.subject,
    message: contact.message,
  }).catch(() => {});

  res.status(201).json(new ApiResponse(201, "Message sent successfully. We'll get back to you soon!", contact));
});

// GET /api/v1/contact — admin only
export const getContacts = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;

  const filter = { isDeleted: false };
  if (status) filter.status = status;

  const skip = (page - 1) * limit;
  const [contacts, total] = await Promise.all([
    ContactService.getContactsPaginated(filter, skip, parseInt(limit)),
    ContactService.countContacts(filter),
  ]);

  res.json(
    new ApiResponse(200, "Contacts fetched successfully", {
      contacts,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    })
  );
});

// GET /api/v1/contact/:id — admin only
export const getContact = asyncHandler(async (req, res) => {
  const contact = await ContactService.getContactById(req.params.id);
  if (!contact) {
    return res.status(404).json(new ApiResponse(404, "Contact not found", null));
  }

  // Mark as Read automatically
  if (contact.status === "New") {
    await ContactService.updateContact(req.params.id, { status: "Read" });
  }

  res.json(new ApiResponse(200, "Contact fetched successfully", contact));
});

// PUT /api/v1/contact/:id — admin only (update status, add reply)
export const updateContact = asyncHandler(async (req, res) => {
  const contact = await ContactService.updateContact(req.params.id, req.body);
  res.json(new ApiResponse(200, "Contact updated successfully", contact));
});

// DELETE /api/v1/contact/:id — admin only (soft delete)
export const deleteContact = asyncHandler(async (req, res) => {
  await ContactService.updateContact(req.params.id, { isDeleted: true });
  res.json(new ApiResponse(200, "Contact deleted successfully"));
});
