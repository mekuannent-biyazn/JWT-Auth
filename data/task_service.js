import Task from "../models/task.js";

export async function createTask(taskdata) {
  try {
    const task = Task(taskdata);
    return await task.save();
  } catch (err) {
    throw err;
  }
}

export async function getTasks() {
  return await Task.find();
}

export async function getTaskById(id) {
  return await Task.findById(id);
}

export async function updateTask(id, updatedData) {
  const newTask = await Task.findByIdAndUpdate(id, updatedData, { new: true });
  return newTask;
}

export async function deleteTask(id) {
  return await Task.findByIdAndDelete(id);
}

export async function getTasksByUserId(userId) {
  return await Task.find({ assignedTo: userId })
    .populate("assignedTo", "username email")
    .populate("createdBy", "username");
}

export async function getTasksAssignedByAdmin(adminId) {
  return await Task.find({ createdBy: adminId })
    .populate("assignedTo", "username email")
    .populate("createdBy", "username");
}
