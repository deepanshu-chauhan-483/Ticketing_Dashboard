import { Queue } from "bullmq";

// Read Redis env variables safely
const REDIS_HOST = process.env.REDIS_HOST!;
const REDIS_PORT = Number(process.env.REDIS_PORT || 6379);
const REDIS_PASSWORD = process.env.REDIS_PASSWORD || "";

if (!REDIS_HOST) {
  throw new Error("REDIS_HOST is not set in .env");
}

// Initialize the queue
const queue = new Queue("emailQueue", {
  connection: {
    host: REDIS_HOST,
    port: REDIS_PORT,
    password: REDIS_PASSWORD || undefined,
  },
});

// Function to enqueue email jobs
export async function enqueueEmail(to: string, subject: string, text: string) {
  await queue.add(
    "sendEmail",
    { to, subject, text },
    {
      attempts: 3,
      backoff: { type: "exponential", delay: 1000 },
    }
  );
}
