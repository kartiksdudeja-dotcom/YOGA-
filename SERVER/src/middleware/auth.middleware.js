import { verifyAccessToken } from "../utils/token.js";
import Founder from "../modules/auth/auth.model.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

// Protect routes — requires valid JWT access token
export const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) throw new ApiError(401, "Not authenticated. Please log in.");

  let decoded;

  try {
    decoded = verifyAccessToken(token);
  } catch (error) {
    throw new ApiError(401, "Invalid or expired access token.");
  }

  const founder = await Founder.findById(decoded.id);
  if (!founder) throw new ApiError(401, "The founder no longer exists.");
  if (!founder.isActive) throw new ApiError(403, "Account is deactivated.");

  req.founder = { id: founder._id, role: founder.role, name: founder.name };
  next();
});

// Restrict to specific roles
export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.founder?.role)) {
      throw new ApiError(
        403,
        "You do not have permission to perform this action.",
      );
    }
    next();
  };
};
