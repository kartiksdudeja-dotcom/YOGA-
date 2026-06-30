import { body } from "express-validator";
import { validate } from "../utils/validator.js";

export const createTestimonialValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("message").trim().notEmpty().withMessage("Message is required"),
  body("rating")
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be between 1 and 5"),
  validate,
];

export const updateTestimonialValidation = [
  body("rating")
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be between 1 and 5"),
  validate,
];
