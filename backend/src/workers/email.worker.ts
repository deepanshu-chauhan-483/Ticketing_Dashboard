import { Worker } from "bullmq";
import nodemailer from "nodemailer";
import logger from "../utils/logger";

// Load environment variables safely
const REDIS_HOST = process.env.REDIS_HOST!;
const REDIS_PORT = Number(process.env.REDIS_PORT || 6379);
const REDIS_PASSWORD = process.env.REDIS_PASSWORD || "";

const SMTP_HOST = process.env.SMTP_HOST!;
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const SMTP_USER = process.env.SMTP_USER!;
const SMTP_PASS = process.env.SMTP_PASS!;
const SMTP_FROM = process.env.EMAIL_FROM!;

if (!REDIS_HOST || !SMTP_HOST || !SMTP_USER || !SMTP_PASS || !SMTP_FROM) {
  throw new Error("Required environment variables are missing!");
}

// Redis connection config
const connection = {
  host: REDIS_HOST,
  port: REDIS_PORT,
  password: REDIS_PASSWORD || undefined,
};

async function startWorker() {
  logger.info("Starting email worker...");

  const worker = new Worker(
    "emailQueue",
    async (job) => {
      const { to, subject, text } = job.data;

      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: SMTP_PORT,
        secure: false, // true for 465, false for other ports
        auth: {
          user: SMTP_USER,
          pass: SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: SMTP_FROM,
        to,
        subject,
        text,
      });

      logger.info(`Email worker sent to ${to}`);
    },
    { connection }
  );

  worker.on("failed", (job, err) => {
    logger.error("Email job failed", job?.id, err);
  });

  worker.on("completed", (job) => {
    logger.info("Email job completed", job.id);
  });
}

startWorker().catch((err) => {
  logger.error("Worker error", err);
  process.exit(1);
});
