import axios from "axios";
import { auth } from "../firebase";

const API = axios.create({ baseURL: "http://localhost:5001/api" });

// Add a request interceptor to include the token in every request
API.interceptors.request.use(async (req) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// User routes
export const syncUser = () => API.post("/users/sync");
console.log("Hello from api.js");

console.log("Current User:", auth.currentUser);
// Task routes
export const getTasks = () => API.get("/tasks");
export const createTask = (taskData) => API.post("/tasks", taskData);
export const updateTask = (id, taskData) => API.put(`/tasks/${id}`, taskData);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);
