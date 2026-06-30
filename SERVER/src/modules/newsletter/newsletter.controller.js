import * as NewsletterService from "./newsletter.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import ApiError from "../../utils/ApiError.js";
import { sendSubscriptionConfirmation } from "../../jobs/newsletter.job.js";

// POST /api/v1/newsletter/subscribe — public
export const subscribe = asyncHandler(async (req, res) => {
  const { email, name } = req.body;
  if (!email) throw new ApiError(400, "Email is required");

  // Check if already subscribed
  const existing = await NewsletterService.findByEmail(email);
  if (existing) {
    if (existing.isSubscribed) {
      return res.json(new ApiResponse(200, "You are already subscribed!", existing));
    }
    // Re-subscribe
    const resubscribed = await NewsletterService.resubscribe(email);
    return res.json(new ApiResponse(200, "Welcome back! You've been re-subscribed.", resubscribed));
  }

  const subscriber = await NewsletterService.subscribe({ email, name });

  // Send confirmation email (non-blocking)
  sendSubscriptionConfirmation(email, name).catch(() => {});

  res.status(201).json(new ApiResponse(201, "Subscribed successfully! 🎉", subscriber));
});

// GET /api/v1/newsletter — admin only
export const getSubscribers = asyncHandler(async (req, res) => {
  const { isSubscribed, page = 1, limit = 20 } = req.query;

  const filter = { isDeleted: false };
  if (isSubscribed !== undefined) filter.isSubscribed = isSubscribed === "true";

  const skip = (page - 1) * limit;
  const [subscribers, total] = await Promise.all([
    NewsletterService.getSubscribersPaginated(filter, skip, parseInt(limit)),
    NewsletterService.countSubscribers(filter),
  ]);

  res.json(
    new ApiResponse(200, "Subscribers fetched", {
      subscribers,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    })
  );
});

// POST /api/v1/newsletter/unsubscribe — public
export const unsubscribe = asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email) throw new ApiError(400, "Email is required");
  const result = await NewsletterService.unsubscribe(email);
  res.json(new ApiResponse(200, "You have been unsubscribed.", result));
});

// DELETE /api/v1/newsletter/:id — admin only
export const deleteSubscriber = asyncHandler(async (req, res) => {
  await NewsletterService.deleteSubscriber(req.params.id);
  res.json(new ApiResponse(200, "Subscriber deleted"));
});
