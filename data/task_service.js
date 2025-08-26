import Task from "../models/task.js";

export async function createTask(taskdata) {
  const task = Task.create(taskdata);
  return await task.save();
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
