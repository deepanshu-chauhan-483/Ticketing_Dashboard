import { Request, Response } from "express";
import { NotificationRepository } from "../repositories/NotificationRepository";

export class NotificationController {
  static async list(req: Request, res: Response) {
    const userId = req.user?._id;
    const notes = await NotificationRepository.listForUser(userId);
    res.json(notes);
  }

  static async markRead(req: Request, res: Response) {
    const { id } = req.params;
    const note = await NotificationRepository.markRead(id);
    res.json(note);
  }
}
