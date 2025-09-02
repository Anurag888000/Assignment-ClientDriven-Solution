// backend/controllers/taskController.js

const Task = require("../models/Task");
const User = require("../models/User");

// CREATE a task
exports.createTask = async (req, res) => {
  const { title } = req.body;
  try {
    // Step 1: Find the user in our database using the UID from the token.
    const mongoUser = await User.findOne({ firebaseUid: req.user.uid });
    if (!mongoUser) {
      return res.status(404).json({ message: "User not found in database." });
    }

    // Step 2: Use the MongoDB user's _id to create the task.
    const task = new Task({ title, user: mongoUser._id });
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// READ tasks
exports.getTasks = async (req, res) => {
  try {
    // Step 1: Find the user in our database.
    const mongoUser = await User.findOne({ firebaseUid: req.user.uid });
    if (!mongoUser) {
      return res.status(404).json({ message: "User not found in database." });
    }

    // Step 2: Use the user's role and _id for the logic.
    let tasks;
    if (mongoUser.role === "admin") {
      tasks = await Task.find().populate("user", "email");
    } else {
      tasks = await Task.find({ user: mongoUser._id });
    }
    res.status(200).json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// UPDATE a task
exports.updateTask = async (req, res) => {
  const { title } = req.body;
  try {
    // Step 1: Find the user in our database.
    const mongoUser = await User.findOne({ firebaseUid: req.user.uid });
    if (!mongoUser) {
      return res.status(404).json({ message: "User not found in database." });
    }

    let task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    // Step 2: Use the user's role and _id for authorization.
    if (
      task.user.toString() !== mongoUser._id.toString() &&
      mongoUser.role !== "admin"
    ) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this task" });
    }

    task.title = title || task.title;
    await task.save();
    res.status(200).json(task);
  } catch (error) {
    console.error("Error updating task:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// DELETE a task (This is protected by the 'authorize' middleware)
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    // The authorize middleware now handles the role check,
    // so we can just proceed with deletion.
    await task.deleteOne();
    res.status(200).json({ message: "Task removed" });
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
