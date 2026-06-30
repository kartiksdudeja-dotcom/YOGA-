import { body } from "express-validator";
import { validate } from "../utils/validator.js";

export const createGalleryValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("category").optional().trim(),
  validate,
];

export const updateGalleryValidation = [
  body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
  validate,
];
