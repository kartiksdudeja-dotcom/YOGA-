import { body } from "express-validator";

export const createBlogValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required"),

  body("excerpt")
    .trim()
    .notEmpty()
    .withMessage("Excerpt is required")
    .isLength({ max: 300 })
    .withMessage("Excerpt cannot exceed 300 characters"),

  body("content")
    .notEmpty()
    .withMessage("Content is required"),

  body("category")
    .notEmpty()
    .withMessage("Category is required"),
];
