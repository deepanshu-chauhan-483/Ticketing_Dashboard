// src/config/index.ts
import dotenv from "dotenv";
dotenv.config();

export const config = {
  REDIS_HOST: process.env.REDIS_HOST,
  REDIS_PORT: process.env.REDIS_PORT,
  REDIS_PASSWORD: process.env.REDIS_PASSWORD,
  MONGO_URI: process.env.MONGO_URI,
  PORT: process.env.PORT || 4000,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
  OTP_TTL_SECONDS: Number(process.env.OTP_TTL_SECONDS),
  OTP_LENGTH: Number(process.env.OTP_LENGTH),
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
  SMTP_HOST: process.env.SMTP_HOST,
  SMTP_PORT: Number(process.env.SMTP_PORT),
  SMTP_USER: process.env.SMTP_USER,
  SMTP_PASS: process.env.SMTP_PASS,
  EMAIL_FROM: process.env.EMAIL_FROM,
};
