import { body } from "express-validator";
import { validate } from "../utils/validator.js";

export const createHealthValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  validate,
];

export const updateHealthValidation = [
  body("name").optional().trim().notEmpty().withMessage("Name cannot be empty"),
  validate,
];
