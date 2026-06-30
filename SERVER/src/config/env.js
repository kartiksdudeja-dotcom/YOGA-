/**
 * Centralised environment variable accessor.
 * Throws at startup if a required variable is missing.
 */

const required = (key) => {
  const val = process.env[key];
  if (!val) throw new Error(`Missing required env variable: ${key}`);
  return val;
};

const optional = (key, fallback = "") => process.env[key] ?? fallback;

const env = {
  // Server
  NODE_ENV:   optional("NODE_ENV", "development"),
  PORT:       optional("PORT", "5000"),
  CLIENT_URL: optional("CLIENT_URL", "http://localhost:3000"),

  // Database
  MONGODB_URI: optional("MONGODB_URI"),

  // JWT
  JWT_SECRET:         optional("JWT_SECRET"),
  JWT_REFRESH_SECRET: optional("JWT_REFRESH_SECRET"),
  JWT_EXPIRES_IN:     optional("JWT_EXPIRES_IN", "15m"),

  // Cloudinary
  CLOUDINARY_CLOUD_NAME: optional("CLOUDINARY_CLOUD_NAME"),
  CLOUDINARY_API_KEY:    optional("CLOUDINARY_API_KEY"),
  CLOUDINARY_API_SECRET: optional("CLOUDINARY_API_SECRET"),

  // Email
  EMAIL_HOST: optional("EMAIL_HOST"),
  EMAIL_PORT: optional("EMAIL_PORT", "587"),
  EMAIL_USER: optional("EMAIL_USER"),
  EMAIL_PASS: optional("EMAIL_PASS"),

  isProduction: () => process.env.NODE_ENV === "production",
  isDevelopment: () => process.env.NODE_ENV !== "production",
};

export default env;
