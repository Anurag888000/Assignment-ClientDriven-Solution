const express = require("express");
const router = express.Router();
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const { protect, authorize } = require("../middleware/authMiddleware");

// Apply 'protect' middleware to all routes
router.use(protect);

router
  .route("/")
  .post(createTask) // Anyone logged in can create a task
  .get(getTasks); // Logic inside controller differentiates by role

router.route("/:id").put(updateTask); // Logic inside controller checks ownership or admin role

// ONLY an 'admin' can delete a task
router.route("/:id").delete(authorize("admin"), deleteTask);

module.exports = router;
