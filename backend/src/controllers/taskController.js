
import Task from "../models/Task.js";
import { pushToQueue } from "../queue/taskQueue.js";

export const createTask = async (req, res) => {
  try {
    const { title, inputText, operation } = req.body;

    // 1️⃣ Save in DB
    const task = await Task.create({
      title,
      inputText,
      operation,
      user: req.user.id,
      logs: ["Task created"],
    });

    // 2️⃣ PUSH TO REDIS QUEUE 🔥
    await pushToQueue({
      taskId: task._id,
      inputText,
      operation,
    });

    res.status(201).json({
      success: true,
      message: "Task created & queued",
      data: task,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get All Tasks
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update Task
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Delete Task
export const deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};