import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import {
  createUser,
  findUserByName,
  promoteUser,
} from "../data/user_service.js";
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  getTasksByUserId,
  updateTask,
} from "../data/task_service.js";

const JWT_SECRET = process.env.JWT_SECRET;

export async function register(req, res, next) {
  try {
    const { username, password } = req.body;
    if (await findUserByName(username)) {
      return res.status(400).json({ error: "username already exists!" });
    }
    const user = await createUser(username, password);
    res.status(201).json({
      message: "user registerd successfully!",
      user: { id: user._id, username: user.username, role: user.role },
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    const user = await findUserByName(username);

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "InValid credentials!" });
    }

    const token = jwt.sign(
      { sub: user._id.toJSON(), username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    res.json({ token });
  } catch (err) {
    next(err);
  }
}

export async function promote(req, res, next) {
  try {
    const update = await promoteUser(req.params.id);
    if (!update) {
      return res.status(404).json({ error: "User Not Found!" });
    }
    res.json({ message: "User Promoted To Admin", user: update });
  } catch (err) {
    next(err);
  }
}

export async function createTaskCtrl(req, res, next) {
  try {
    // Add createdBy (admin ID) to the task data
    const taskData = {
      ...req.body,
      createdBy: req.user.id, // Admin who is creating the task
    };

    const task = await createTask(taskData);
    res.status(201).json({
      message: "Task created successfully!",
      task,
    });
  } catch (err) {
    next(err);
  }
}
//.........................

export async function getTasksCtrl(req, res, next) {
  try {
    res.json(await getTasks());
  } catch (err) {
    next(err);
  }
}

export async function getTaskCtrl(req, res, next) {
  try {
    const task = await getTaskById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: "Task Not Found!" });
    }
    res.json(task);
  } catch (err) {
    next(err);
  }
}

export async function updateTaskCtrl(req, res, next) {
  try {
    const task = await updateTask(req.params.id, req.body);
    if (!task) return res.status(404).json({ error: "task not found!" });
    res.json(task);
  } catch (err) {
    next(err);
  }
}

export async function deleteTaskCtrl(req, res, next) {
  try {
    const task = await deleteTask(req.params.id);
    if (!task) return res.status(404).json({ error: "task not found!" });
    res.json({ message: "task deleted successfully!" });
  } catch (err) {
    next(err);
  }
}

//...........................

export async function getUserTasksCtrl(req, res, next) {
  try {
    const userId = req.user.id; // Get the logged-in user's ID
    const tasks = await getTasksByUserId(userId);

    res.json({
      message: "Tasks retrieved successfully",
      count: tasks.length,
      tasks,
    });
  } catch (err) {
    next(err);
  }
}

export async function getAdminCreatedTasksCtrl(req, res, next) {
  try {
    const adminId = req.user.id; // Get the admin's ID
    const tasks = await getTasksAssignedByAdmin(adminId);

    res.json({
      message: "Tasks created by admin retrieved successfully",
      count: tasks.length,
      tasks,
    });
  } catch (err) {
    next(err);
  }
}
