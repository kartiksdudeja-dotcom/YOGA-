/**
 * Newsletter Job
 * ─────────────
 * Sends a scheduled digest email to all active subscribers.
 * Call scheduleNewsletterJob() at server startup to activate.
 *
 * For production, replace setInterval with node-cron:
 *   import cron from "node-cron";
 *   cron.schedule("0 9 * * 1", sendWeeklyDigest);  // Every Monday at 9AM
 */

import Newsletter from "../modules/newsletter/newsletter.model.js";
import transporter from "../utils/mailer.js";
import logger from "../utils/logger.js";

// ─── Send weekly digest to all active subscribers ─────────────────────────────
export const sendWeeklyDigest = async (subject, htmlContent) => {
  try {
    const subscribers = await Newsletter.find({
      isSubscribed: true,
      isDeleted: false,
    }).select("email name");

    if (!subscribers.length) {
      logger.info("[NewsletterJob] No active subscribers found.");
      return;
    }

    const emails = subscribers.map((s) => s.email);

    const mailOptions = {
      from: `"Trikaya Yoga" <${process.env.EMAIL_USER}>`,
      bcc: emails,
      subject: subject || "Trikaya Yoga — Weekly Update 🧘",
      html:
        htmlContent ||
        `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #22c55e;">Trikaya Yoga 🙏</h2>
          <p>Thank you for being part of our community.</p>
          <p>Stay tuned for our latest health tips, yoga practices, and events.</p>
          <hr style="border:none; border-top:1px solid #eee; margin:20px 0;" />
          <small style="color:#999;">
            You are receiving this because you subscribed to Trikaya Yoga updates.
            <a href="${process.env.CLIENT_URL}/newsletter/unsubscribe">Unsubscribe</a>
          </small>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    logger.info(`[NewsletterJob] Digest sent to ${emails.length} subscribers.`);
  } catch (err) {
    logger.error(`[NewsletterJob] Failed to send digest: ${err.message}`);
  }
};

// ─── Send contact-form notification to admin ──────────────────────────────────
export const sendContactNotification = async ({ name, email, subject, message }) => {
  try {
    await transporter.sendMail({
      from: `"Trikaya Yoga Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `📩 New Contact Form — ${subject || "General Inquiry"}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #22c55e;">New Contact Message</h2>
          <table style="width:100%; border-collapse:collapse;">
            <tr><td style="padding:8px; font-weight:bold;">Name</td><td>${name}</td></tr>
            <tr><td style="padding:8px; font-weight:bold;">Email</td><td>${email}</td></tr>
            <tr><td style="padding:8px; font-weight:bold;">Subject</td><td>${subject || "—"}</td></tr>
            <tr><td style="padding:8px; font-weight:bold;">Message</td><td>${message}</td></tr>
          </table>
          <hr style="border:none; border-top:1px solid #eee; margin:20px 0;" />
          <small style="color:#999;">Trikaya Yoga CRM Notification</small>
        </div>
      `,
    });
    logger.info(`[NewsletterJob] Contact notification sent for: ${email}`);
  } catch (err) {
    logger.error(`[NewsletterJob] Contact notification failed: ${err.message}`);
  }
};

// ─── Send subscription confirmation to new subscriber ────────────────────────
export const sendSubscriptionConfirmation = async (email, name) => {
  try {
    await transporter.sendMail({
      from: `"Trikaya Yoga" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "You're subscribed to Trikaya Yoga! 🧘",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #22c55e;">Welcome, ${name || "Friend"}! 🙏</h2>
          <p>Thank you for subscribing to <strong>Trikaya Yoga</strong> updates.</p>
          <p>You'll receive health tips, yoga guides, and event announcements straight to your inbox.</p>
          <hr style="border:none; border-top:1px solid #eee; margin:20px 0;" />
          <small style="color:#999;">
            Don't want updates? 
            <a href="${process.env.CLIENT_URL}/newsletter/unsubscribe">Unsubscribe here</a>
          </small>
        </div>
      `,
    });
    logger.info(`[NewsletterJob] Subscription confirmation sent to: ${email}`);
  } catch (err) {
    logger.error(`[NewsletterJob] Subscription confirmation failed: ${err.message}`);
  }
};
