import { body } from "express-validator";
import { validate } from "../utils/validator.js";

export const createContactValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required")
    .isLength({ min: 10 })
    .withMessage("Message must be at least 10 characters"),
  validate,
];

export const updateContactValidation = [
  body("status")
    .optional()
    .isIn(["New", "Read", "Replied", "Closed"])
    .withMessage("Invalid status"),
  validate,
];
