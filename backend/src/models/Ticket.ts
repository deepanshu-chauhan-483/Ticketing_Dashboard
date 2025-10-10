import { Schema, model, Document } from "mongoose";

export interface ITicket extends Document {
  projectId: any;
  title: string;
  description?: string;
  status: string;
  createdBy?: any;
  assignedTo?: any[];
  history: { action: string; by?: any; at?: Date; meta?: any }[];
}

const TicketSchema = new Schema<ITicket>(
  {
    projectId: { type: Schema.Types.ObjectId, ref: "Project", required: true },
    title: { type: String, required: true },
    description: { type: String },
    status: { type: String, enum: ["Proposed", "Todo", "Inprogress", "Done", "Deployed"], default: "Proposed" },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    assignedTo: [{ type: Schema.Types.ObjectId, ref: "User" }],
    history: [
      {
        action: String,
        by: { type: Schema.Types.ObjectId, ref: "User" },
        at: Date,
        meta: Schema.Types.Mixed
      }
    ]
  },
  { timestamps: true }
);

export const Ticket = model<ITicket>("Ticket", TicketSchema);
