import { Notification } from "../models/Notification";

export class NotificationRepository {
  static async create(payload: any) {
    return Notification.create(payload);
  }

  static async listForUser(userId: string, limit = 50) {
    return Notification.find({ userId }).sort({ createdAt: -1 }).limit(limit);
  }

  static async markRead(id: string) {
    return Notification.findByIdAndUpdate(id, { read: true }, { new: true });
  }
}
