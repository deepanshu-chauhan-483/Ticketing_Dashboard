import { Request, Response } from "express";
import { ProjectRepository } from "../repositories/ProjectRepository";
import bcrypt from "bcryptjs";
import { config } from "../config";

export class ProjectController {
  static async list(req: Request, res: Response) {
    const projects = await ProjectRepository.list();
    res.json(projects);
  }

  static async create(req: Request, res: Response) {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "name required" });
    const project = await ProjectRepository.create({ name, ownerId: req.user?._id });
    res.json(project);
  }

  static async toggleShowUserInfo(req: Request, res: Response) {
    const { projectId } = req.params;
    const { password, showUserInfo } = req.body;
    if (!password) return res.status(400).json({ message: "password required" });
    // verify password (in real world store hashed admin password)
    if (password !== config.ADMIN_PASSWORD) return res.status(403).json({ message: "Invalid admin password" });
    const project = await ProjectRepository.updateSettings(projectId, { showUserInfo });
    res.json(project);
  }
}
