import mongoose from "mongoose";
import { config } from "./index";
import logger from "../utils/logger";

export async function connectMongo() {
  if (!config.MONGO_URI) throw new Error("MONGO_URI not defined");
  await mongoose.connect(config.MONGO_URI);
  logger.info("Connected to MongoDB");
}
