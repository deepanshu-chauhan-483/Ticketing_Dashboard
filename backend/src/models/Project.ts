import { Schema, model, Document } from "mongoose";

export interface IProject extends Document {
  name: string;
  ownerId: any;
  members: any[];
  settings: { showUserInfo: boolean };
}

const ProjectSchema = new Schema<IProject>(
  {
    name: { type: String, required: true },
    ownerId: { type: Schema.Types.ObjectId, ref: "User" },
    members: [{ type: Schema.Types.ObjectId, ref: "User" }],
    settings: {
      showUserInfo: { type: Boolean, default: false }
    }
  },
  { timestamps: true }
);

export const Project = model<IProject>("Project", ProjectSchema);
