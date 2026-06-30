import { body } from "express-validator";
import { validate } from "../utils/validator.js";

export const subscribeValidation = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("name").optional().trim(),
  validate,
];
