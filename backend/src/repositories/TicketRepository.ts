import { Ticket, ITicket } from "../models/Ticket";

export class TicketRepository {
  static async create(payload: Partial<ITicket>) {
    return Ticket.create(payload);
  }

  static async findByProject(projectId: string) {
    return Ticket.find({ projectId }).sort({ createdAt: 1 });
  }

  static async findById(id: string) {
    return Ticket.findById(id);
  }

  static async update(id: string, updates: Partial<ITicket>) {
    return Ticket.findByIdAndUpdate(id, updates, { new: true });
  }
}
