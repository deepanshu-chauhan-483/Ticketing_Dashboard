import { getIO } from "../socket";
import nodemailer from "nodemailer";
import logger from "../utils/logger";

export interface NotificationPayload {
  userId: string;       // should be user email if sending emails
  message: string;
  ticketId?: string;
  projectId?: string;
}

export interface NotificationStrategy {
  send(payload: NotificationPayload): Promise<void>;
}

/** Websocket strategy */
export class WebsocketStrategy implements NotificationStrategy {
  async send(payload: NotificationPayload) {
    try {
      const io = getIO();
      io.to(`user:${payload.userId}`).emit("notification", payload);
      logger.info("Sent websocket notification to user:", payload.userId);
    } catch (err) {
      logger.error("WebsocketStrategy send error", err);
    }
  }
}

/** Email strategy */
export class EmailStrategy implements NotificationStrategy {
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST!,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER!,
      pass: process.env.SMTP_PASS!,
    },
  });

  private from = process.env.EMAIL_FROM!;
  private appBaseUrl = process.env.APP_BASE_URL || "http://localhost:4000";

  async send(payload: NotificationPayload) {
    try {
      if (!this.from) {
        logger.warn("SMTP not configured, skipping email send");
        return;
      }

      const subject = `Update: ${payload.message}`;
      const text = `${payload.message}\n\nOpen: ${this.appBaseUrl}/projects/${payload.projectId || ""}/tickets/${payload.ticketId || ""}`;

      await this.transporter.sendMail({
        from: this.from,
        to: payload.userId, // assumes userId is email; adapt if necessary
        subject,
        text,
      });

      logger.info("Email sent to user:", payload.userId);
    } catch (err) {
      logger.error("EmailStrategy send error", err);
    }
  }
}
