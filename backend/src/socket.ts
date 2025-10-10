import { Server as HTTPServer } from "http";
import { Server, Socket } from "socket.io";
import jwt from "jsonwebtoken";
import logger from "./utils/logger";

interface JWTPayload {
  _id: string;
  email: string;
  [key: string]: any;
}

// Extend Socket type to include `user`
interface AuthenticatedSocket extends Socket {
  user?: JWTPayload;
}

let io: Server;

export function initSocket(server: HTTPServer) {
  io = new Server(server, {
    cors: { origin: "*" },
  });

  io.use((socket: AuthenticatedSocket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next();
    try {
      const secret = process.env.JWT_SECRET!;
      const payload = jwt.verify(token, secret) as JWTPayload;
      socket.user = payload;
      next();
    } catch (err) {
      // allow anonymous connections too, or call next(err) to block
      next();
    }
  });

  io.on("connection", (socket: AuthenticatedSocket) => {
    const user = socket.user;
    logger.info("Socket connected", socket.id, "user:", user?.email);

    if (user) {
      socket.join(`user:${user._id}`);
    }

    socket.on("joinProject", (projectId: string) => {
      socket.join(`project:${projectId}`);
      logger.info(`Socket ${socket.id} joined project:${projectId}`);
    });

    socket.on("leaveProject", (projectId: string) => {
      socket.leave(`project:${projectId}`);
      logger.info(`Socket ${socket.id} left project:${projectId}`);
    });

    socket.on("disconnect", () => {
      logger.info("Socket disconnected", socket.id);
    });
  });

  logger.info("Socket.IO initialized");
}

export function getIO() {
  if (!io) throw new Error("Socket.IO not initialized");
  return io;
}
