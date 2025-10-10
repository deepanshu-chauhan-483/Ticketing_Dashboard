import Redis, { RedisOptions } from "ioredis";
import { config } from "./index";
import logger from "../utils/logger";

let redisClient: Redis | null = null;

export async function initRedis() {
  const redisOptions: RedisOptions = {
    host: config.REDIS_HOST,
    port: Number(config.REDIS_PORT),
    password: config.REDIS_PASSWORD || undefined,
  };

  redisClient = new Redis(redisOptions);

  redisClient.on("connect", () => logger.info("✅ Connected to Redis"));
  redisClient.on("error", (err) => logger.error("❌ Redis error:", err));
}

export function getRedis(): Redis {
  if (!redisClient) throw new Error("Redis not initialized");
  return redisClient;
}
