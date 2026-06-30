/**
 * sendEmail — re-exports mailer helpers from the central mailer.js utility.
 * Provides: sendPasswordResetEmail, sendWelcomeEmail, and the transporter.
 */
export { sendPasswordResetEmail, sendWelcomeEmail, default } from "./mailer.js";
