import { Project, IProject } from "../models/Project";

export class ProjectRepository {
  static async create(payload: Partial<IProject>) {
    return Project.create(payload);
  }

  static async findById(id: string) {
    return Project.findById(id);
  }

  static async list() {
    return Project.find().lean();
  }

  static async updateSettings(projectId: string, settings: Partial<IProject["settings"]>) {
    return Project.findByIdAndUpdate(projectId, { $set: { settings } }, { new: true });
  }
}
