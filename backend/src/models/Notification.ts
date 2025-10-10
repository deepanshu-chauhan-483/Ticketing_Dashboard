import { Schema, model, Document } from "mongoose";

export interface INotification extends Document {
  userId: any;
  projectId?: any;
  ticketId?: any;
  type: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

const NotificationSchema = new Schema<INotification>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    projectId: { type: Schema.Types.ObjectId, ref: "Project" },
    ticketId: { type: Schema.Types.ObjectId, ref: "Ticket" },
    type: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Notification = model<INotification>("Notification", NotificationSchema);
