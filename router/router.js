import express from "express";
import {
  createTaskCtrl,
  deleteTaskCtrl,
  getTaskCtrl,
  getTasksCtrl,
  login,
  promote,
  register,
  updateTaskCtrl,
} from "../controllers/controller.js";
import { authenticate, requireRole } from "../middleware/auth_middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/promote/:id", authenticate, requireRole("admin"), promote);

router.get("/tasks", authenticate, getTasksCtrl);
router.get("/tasks/:id", authenticate, getTaskCtrl);
router.post("/tasks", authenticate, requireRole("admin"), createTaskCtrl);
router.put("/tasks/:id", authenticate, requireRole("admin"), updateTaskCtrl);
router.delete("/tasks/:id", authenticate, requireRole("admin"), deleteTaskCtrl);

export default router;
