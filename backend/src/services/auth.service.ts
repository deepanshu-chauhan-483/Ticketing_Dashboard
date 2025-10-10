import { getRedis } from "../config/redis";
import { UserRepository } from "../repositories/UserRepository";
import logger from "../utils/logger";
import crypto from "crypto";
import jwt, { SignOptions } from "jsonwebtoken";
import { config } from "../config";

function generateOTP(length = config.OTP_LENGTH): string {
  return crypto
    .randomInt(Math.pow(10, length - 1), Math.pow(10, length))
    .toString();
}

export class AuthService {
  static async sendOtp(email: string): Promise<boolean> {
    const redis = getRedis();
    const otp = generateOTP();
    const key = `otp:${email}`;

    await redis.set(key, otp, "EX", config.OTP_TTL_SECONDS);
    logger.info(`Sending OTP ${otp} to ${email}`);
    return true;
  }

  static async verifyOtp(email: string, otp: string): Promise<{ token: string; user: any }> {
    const redis = getRedis();
    const key = `otp:${email}`;
    const stored = await redis.get(key);

    if (!stored) throw new Error("OTP expired or not found");
    if (stored !== otp) throw new Error("Invalid OTP");

    await redis.del(key);

    const user = await UserRepository.findOrCreateByEmail(email);

    if (!config.JWT_SECRET) throw new Error("JWT_SECRET is not defined");

    const payload = { _id: user._id, email: user.email };
    
    // Cast expiresIn to the expected type
    const options: SignOptions = { expiresIn: config.JWT_EXPIRES_IN as any };

    const token = jwt.sign(payload, config.JWT_SECRET as string, options);

    return { token, user };
  }
}
