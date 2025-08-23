import axios from "axios";

const API_URL = "https://admin-api.sjamicrofoundation.com/api";

// ✅ Axios instance
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // agar cookie-based login hai
});

// 🔑 token interceptor (JWT case me)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// =================== Notifications API ===================

// Get all notifications
export const getAllNotifications = async () => {
  try {
    const res = await api.get(`/notifications/get_all`);
    return res.data?.notifications || [];
  } catch (err) {
    console.error("Error fetching notifications:", err);
    return [];
  }
};

// Get notification by ID
export const getNotificationById = async (id) => {
  try {
    const res = await api.get(`/notifications/${id}`);
    return res.data?.notification || null;
  } catch (err) {
    console.error(`Error fetching notification ${id}:`, err);
    return null;
  }
};

// Create notification
export const createNotification = async (payload) => {
  try {
    const res = await api.post(`/notifications/create`, payload);
    return res.data;
  } catch (err) {
    console.error("Error creating notification:", err);
    return null;
  }
};

// Mark as read
export const markNotificationAsRead = async (id) => {
  try {
    const res = await api.put(`/notifications/${id}/read`);
    return res.data;
  } catch (err) {
    console.error(`Error marking notification ${id} as read:`, err);
    return null;
  }
};

// Delete notification
export const deleteNotification = async (id) => {
  try {
    const res = await api.delete(`/notifications/${id}`);
    return res.data;
  } catch (err) {
    console.error(`Error deleting notification ${id}:`, err);
    return null;
  }
};
