import { body } from "express-validator";
import { validate } from "../utils/validator.js";

export const createVideoValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("youtubeId")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("YouTube ID cannot be empty"),
  body("url")
    .optional()
    .isURL()
    .withMessage("URL must be a valid URL"),
  validate,
];

export const updateVideoValidation = [
  body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
  validate,
];
