const mongoose = require("mongoose");

const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
const { getDashboardStats } = require("../services/taskService");

const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json({ tasks });
});

const getStats = asyncHandler(async (req, res) => {
  const stats = await getDashboardStats(req.user._id);
  res.status(200).json({ stats });
});

const createTask = asyncHandler(async (req, res) => {
  const { title, priority = "medium", focusScore = 5 } = req.body;

  if (!title?.trim()) {
    throw new AppError("Task title is required", 400);
  }

  const task = await Task.create({
    title: title.trim(),
    priority,
    focusScore,
    userId: req.user._id,
  });

  res.status(201).json({
    message: "Task created successfully",
    task,
  });
});

const updateTask = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, status, priority, focusScore } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid task id", 400);
  }

  const task = await Task.findOne({ _id: id, userId: req.user._id });

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  if (title !== undefined) {
    task.title = title.trim();
  }

  if (status !== undefined) {
    task.status = status;
    task.completedAt = status === "completed" ? new Date() : null;
  }

  if (priority !== undefined) {
    task.priority = priority;
  }

  if (focusScore !== undefined) {
    task.focusScore = focusScore;
  }

  await task.save();

  res.status(200).json({
    message: "Task updated successfully",
    task,
  });
});

const deleteTask = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid task id", 400);
  }

  const task = await Task.findOneAndDelete({ _id: id, userId: req.user._id });

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  res.status(200).json({
    message: "Task deleted successfully",
  });
});

module.exports = {
  getTasks,
  getStats,
  createTask,
  updateTask,
  deleteTask,
};
