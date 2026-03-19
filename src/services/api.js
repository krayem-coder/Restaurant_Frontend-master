import axios from "axios";

const api = axios.create({
  baseURL: `${process.env.REACT_APP_API_URL}/api`,
});

// Optional: Add token automatically if using JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // or use context
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/* ==========================
   User Auth Routes
========================== */
export const signup = (data) => api.post("/users/signup", data);
export const signin = (data) => api.post("/users/signin", data);
export const logout = () => api.post("/users/logout");

/* ==========================
   User Generic Routes
========================== */
export const getAllUsers = () => api.get("/users");
export const getUser = (id) => api.get(`/users/${id}`);
export const createUser = (data) => api.post("/users", data);
export const updateUser = (id, data) => api.put(`/users/${id}`, data);
export const deleteUser = (id) => api.delete(`/users/${id}`);

/* ==========================
   Table Routes
========================== */
// Specific routes first
export const getTablesByCapacity = (min) => api.get(`/tables/capacity/${min}`);
export const deleteTableIfCapacityOK = (id) =>
  api.delete(`/tables/capacity/${id}`);

// Generic table routes
export const getAllTables = () => api.get("/tables");
export const getTable = (id) => api.get(`/tables/${id}`);
export const createTable = (data) => api.post("/tables", data);
export const updateTable = (id, data) => api.put(`/tables/${id}`, data);
export const deleteTable = (id) => api.delete(`/tables/${id}`);

/* ==========================
   Reservation Routes
========================== */
export const createReservation = (data) => api.post("/reservations", data);
export const getReservations = () => api.get("/reservations");

export default api;
