import { initRedis, getRedis } from "./config/redis";


(async () => {
  try {
    await initRedis(); 
    const redis = getRedis();

    
    await redis.set("test-key", "Hello Redis!");
    const value = await redis.get("test-key");

    console.log("✅ Redis test-key value:", value);

    
    redis.disconnect();
  } catch (err) {
    console.error("❌ Redis test failed:", err);
  }
})();
