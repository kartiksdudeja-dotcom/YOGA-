import { body } from "express-validator";
import { validate } from "../utils/validator.js";

export const createEventValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("date").notEmpty().withMessage("Date is required").isISO8601().withMessage("Invalid date format"),
  body("location").optional().trim(),
  validate,
];

export const updateEventValidation = [
  body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
  body("date").optional().isISO8601().withMessage("Invalid date format"),
  validate,
];
