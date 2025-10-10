import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  name?: string;
  roles: string[];
  lastSeen?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true },
    name: { type: String },
    roles: { type: [String], default: [] },
    lastSeen: { type: Date }
  },
  { timestamps: true }
);

export const User = model<IUser>("User", UserSchema);
