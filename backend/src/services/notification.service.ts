import { NotificationRepository } from "../repositories/NotificationRepository";
import { WebsocketStrategy, EmailStrategy } from "../strategies/notification.strategy";
import { getIO } from "../socket";
import { getRedis } from "../config/redis";
import logger from "../utils/logger";

export class NotificationService {
  static async notifyUser({ userId, message, ticketId, projectId }: { userId: string; message: string; ticketId?: string; projectId?: string }) {
    // persist notification
    await NotificationRepository.create({ userId, message, ticketId, projectId, type: "ticket_update" });

    // check if user online via socket rooms (or presence in Redis)
    try {
      const io = getIO();
      // check if user has connected sockets via room size
      const sockets = await io.in(`user:${userId}`).fetchSockets();
      if (sockets.length > 0) {
        const ws = new WebsocketStrategy();
        await ws.send({ userId, message, ticketId, projectId });
      } else {
        // enqueue email - simplified: call email strategy directly or create a Bull job
        const email = new EmailStrategy();
        await email.send({ userId, message, ticketId, projectId });
      }
    } catch (err) {
      logger.error("NotificationService error:", err);
    }
  }
}
