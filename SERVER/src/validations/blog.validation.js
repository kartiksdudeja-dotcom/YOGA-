import { body } from "express-validator";
import { validate } from "../utils/validator.js";

export const createBlogValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("excerpt")
    .trim()
    .notEmpty()
    .withMessage("Excerpt is required")
    .isLength({ max: 300 })
    .withMessage("Excerpt max 300 characters"),
  body("content").notEmpty().withMessage("Content is required"),
  body("category").notEmpty().withMessage("Category is required"),
  validate,
];

export const updateBlogValidation = [
  body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
  body("excerpt").optional().isLength({ max: 300 }).withMessage("Excerpt max 300 characters"),
  validate,
];
