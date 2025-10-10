// src/config/index.ts
import dotenv from "dotenv";
dotenv.config();

/**
 * Helper to safely get environment variables.
 * Throws an error if a required variable is missing.
 */
function getEnv(key: string, defaultValue?: string): string {
  const value = process.env[key] || defaultValue;
  if (!value) throw new Error(`Missing env variable: ${key}`);
  return value;
}

export const config = {
  // App
  APP_BASE_URL: getEnv("APP_BASE_URL", "http://localhost:4000"),
  PORT: Number(process.env.PORT || 4000),

  // MongoDB
  MONGO_URI: getEnv("MONGO_URI"),

  // JWT
  JWT_SECRET: getEnv("JWT_SECRET"),
  JWT_EXPIRES_IN: getEnv("JWT_EXPIRES_IN", "7"),

  // Redis
  REDIS_HOST: getEnv("REDIS_HOST", "127.0.0.1"),
  REDIS_PORT: Number(getEnv("REDIS_PORT", "6379")),
  REDIS_PASSWORD: process.env.REDIS_PASSWORD || undefined,

  // OTP
  OTP_LENGTH: Number(getEnv("OTP_LENGTH", "6")),
  OTP_TTL_SECONDS: Number(getEnv("OTP_TTL_SECONDS", "600")),

  // Admin password (optional)
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || "",

  // SMTP (Email)
  SMTP: {
    host: getEnv("SMTP_HOST"),
    port: Number(getEnv("SMTP_PORT", "587")),
    user: getEnv("SMTP_USER"),
    pass: getEnv("SMTP_PASS"),
    from: getEnv("EMAIL_FROM"),
  },
};
