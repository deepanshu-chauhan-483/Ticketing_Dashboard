import http from "http";
import { createServer } from "http";
import { initSocket } from "./socket";
import { connectMongo } from "./config/db";
import { initRedis } from "./config/redis";
import { config } from "./config";
import logger from "./utils/logger";
import { app } from "./app";

const server = createServer(app);

async function start() {
  try {
    await connectMongo();
    await initRedis();
    initSocket(server); // attaches socket.io handlers
    server.listen(config.PORT, () => {
      logger.info(`Server listening on port ${config.PORT}`);
    });
  } catch (err) {
    logger.error("Bootstrap error:", err);
    process.exit(1);
  }
}

start();

process.on("uncaughtException", (err) => {
  logger.error("Uncaught Exception", err);
});

process.on("unhandledRejection", (reason) => {
  logger.error("Unhandled Rejection", reason);
});
