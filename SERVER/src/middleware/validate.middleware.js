import { validationResult } from "express-validator";
import ApiError from "../utils/ApiError.js";

/**
 * Run express-validator rules and short-circuit with 422 if any errors found.
 * Usage: router.post("/", [rules...], validate, controller)
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors
      .array()
      .map((e) => `${e.path}: ${e.msg}`)
      .join("; ");
    throw new ApiError(422, message);
  }
  next();
};

export default validate;
