import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import * as api from "../api";
import { auth } from "../firebase";

const Dashboard = () => {
  const { currentUser, userRole } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  // --- NEW STATE for handling which task is being edited ---
  const [editingTaskId, setEditingTaskId] = useState(null); // Stores the ID of the task being edited
  const [editingTaskTitle, setEditingTaskTitle] = useState(""); // Stores the new title for the task

  const fetchTasks = async () => {
    try {
      const { data } = await api.getTasks();
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
      setError(err.response?.data?.message || "Failed to fetch tasks.");
    }
  };

  useEffect(() => {
    if (currentUser) {
      fetchTasks();
    }
  }, [currentUser]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      await api.createTask({ title });
      setTitle("");
      fetchTasks();
    } catch (err) {
      console.error("Failed to create task:", err);
      setError(err.response?.data?.message || "Failed to create task.");
    }
  };

  // --- NEW FUNCTION to start editing a task ---
  const handleStartEdit = (task) => {
    setEditingTaskId(task._id);
    setEditingTaskTitle(task.title);
  };

  // --- NEW FUNCTION to cancel editing ---
  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setEditingTaskTitle("");
  };

  // --- NEW FUNCTION to submit the updated task ---
  const handleUpdateSubmit = async (e, taskId) => {
    e.preventDefault();
    setError("");
    try {
      await api.updateTask(taskId, { title: editingTaskTitle });
      fetchTasks();
      handleCancelEdit(); // Exit editing mode on success
    } catch (err) {
      console.error("Failed to update task:", err);
      setError(err.response?.data?.message || "Failed to update task.");
    }
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await api.deleteTask(id);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete task.");
    }
  };

  if (!currentUser) {
    return <p>Loading dashboard...</p>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="user-info">
          <p>{currentUser.email}</p>
          <p>
            Role: <strong>{userRole}</strong>
          </p>
          <button onClick={() => auth.signOut()} className="logout-button">
            Sign Out
          </button>
        </div>
      </header>

      <form onSubmit={handleCreate} className="task-form">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a new task..."
          className="input-field"
        />
        <button type="submit" className="submit-button">
          Add Task
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul className="task-list">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <li key={task._id} className="task-item">
              {/* --- UPDATED JSX: Conditionally render either display or edit mode --- */}
              {editingTaskId === task._id ? (
                // EDIT MODE
                <form
                  onSubmit={(e) => handleUpdateSubmit(e, task._id)}
                  className="task-form"
                >
                  <input
                    type="text"
                    value={editingTaskTitle}
                    onChange={(e) => setEditingTaskTitle(e.target.value)}
                    className="input-field"
                  />
                  <button type="submit" className="submit-button">
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="delete-button"
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                // DISPLAY MODE
                <>
                  <span>{task.title}</span>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      onClick={() => handleStartEdit(task)}
                      className="submit-button"
                      style={{ backgroundColor: "#17a2b8" }}
                    >
                      Edit
                    </button>
                    {userRole === "admin" && (
                      <button
                        onClick={() => handleDelete(task._id)}
                        className="delete-button"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </>
              )}
            </li>
          ))
        ) : (
          <p className="no-tasks">You have no tasks. Great job!</p>
        )}
      </ul>
    </div>
  );
};

export default Dashboard;
