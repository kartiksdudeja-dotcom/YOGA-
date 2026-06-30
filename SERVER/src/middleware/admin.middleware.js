import ApiError from "../utils/ApiError.js";

/**
 * Restrict access to admin/founder only.
 * Must be used AFTER the `protect` middleware.
 */
const adminOnly = (req, res, next) => {
  const allowed = ["admin", "founder", "superadmin"];
  const role = String(req.founder?.role || "").toLowerCase();

  if (!req.founder || !allowed.includes(role)) {
    throw new ApiError(403, "Access denied. Admins only.");
  }
  next();
};

export default adminOnly;
