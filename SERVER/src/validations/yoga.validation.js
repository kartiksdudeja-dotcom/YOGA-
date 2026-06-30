import { body } from "express-validator";
import { validate } from "../utils/validator.js";

export const createYogaValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("sanskritName").optional().trim(),
  body("difficulty")
    .optional()
    .isIn(["Beginner", "Intermediate", "Advanced"])
    .withMessage("Invalid difficulty level"),
  validate,
];

export const updateYogaValidation = [
  body("name").optional().trim().notEmpty().withMessage("Name cannot be empty"),
  body("difficulty")
    .optional()
    .isIn(["Beginner", "Intermediate", "Advanced"])
    .withMessage("Invalid difficulty level"),
  validate,
];
