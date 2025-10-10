import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { ProjectController } from "../controllers/project.controller";
import { TicketController } from "../controllers/ticket.controller";
import { NotificationController } from "../controllers/notification.controller";
import { protect } from "../middlewares/auth.middleware";

const router = Router();

// Auth
router.post("/auth/send-otp", AuthController.sendOtp);
router.post("/auth/verify-otp", AuthController.verifyOtp);

// Projects
router.get("/projects", protect, ProjectController.list);
router.post("/projects", protect, ProjectController.create);
router.patch("/projects/:projectId/settings/toggle-show-userinfo", protect, ProjectController.toggleShowUserInfo);

// Tickets
router.post("/projects/:projectId/tickets", protect, TicketController.create);
router.get("/projects/:projectId/tickets", protect, TicketController.listByProject);
router.patch("/tickets/:id", protect, TicketController.update);

// Notifications
router.get("/notifications", protect, NotificationController.list);
router.patch("/notifications/:id/read", protect, NotificationController.markRead);

export default router;
