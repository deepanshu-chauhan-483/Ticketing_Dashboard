import { Request, Response } from "express";
import { TicketFactory } from "../factories/ticket.factory";
import { TicketRepository } from "../repositories/TicketRepository";
import { getIO } from "../socket";
import { NotificationService } from "../services/notification.service";

export class TicketController {
  static async create(req: Request, res: Response) {
    const { projectId, title, description } = req.body;
    if (!projectId || !title) return res.status(400).json({ message: "projectId + title required" });

    const ticket = await TicketFactory.create({ projectId, title, description, createdBy: req.user?._id });

    // emit to project room
    const io = getIO();
    io.to(`project:${projectId}`).emit("ticketCreated", ticket);

    // notify project members (simplified: notify owner for demonstration)
    if (req.user && req.user._id) {
      await NotificationService.notifyUser({ userId: req.user.email, message: `${req.user.email} created ticket ${ticket.title}`, ticketId: ticket._id.toString(), projectId });
    }

    res.json(ticket);
  }

  static async listByProject(req: Request, res: Response) {
    const { projectId } = req.params;
    const tickets = await TicketRepository.findByProject(projectId);
    res.json(tickets);
  }

  static async update(req: Request, res: Response) {
    const { id } = req.params;
    const updates = req.body;
    const ticket = await TicketRepository.findById(id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    // append history
    ticket.history.push({ action: "updated", by: req.user?._id, at: new Date(), meta: updates });
    if (updates.status) ticket.status = updates.status;
    if (updates.title) ticket.title = updates.title;
    if (updates.description) ticket.description = updates.description;
    await ticket.save();

    // emit update
    const io = getIO();
    io.to(`project:${ticket.projectId}`).emit("ticketUpdated", ticket);

    // notify (simplified)
    await NotificationService.notifyUser({ userId: req.user.email, message: `${req.user.email} updated ticket ${ticket.title}`, ticketId: ticket._id.toString(), projectId: ticket.projectId.toString() });

    res.json(ticket);
  }
}
