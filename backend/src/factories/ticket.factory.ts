import { TicketRepository } from "../repositories/TicketRepository";
import { Ticket } from "../models/Ticket";

export class TicketFactory {
  // Could accept different templates / types in future
  static async create({ projectId, title, description, createdBy }: { projectId: string; title: string; description?: string; createdBy?: string }) {
    const ticket = await TicketRepository.create({
      projectId,
      title,
      description,
      createdBy,
      history: [{ action: "created", by: createdBy, at: new Date() }]
    });
    return ticket;
  }
}
