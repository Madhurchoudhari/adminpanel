import axios from "axios";

const API_URL = "https://admin-api.sjamicrofoundation.com/api";

// ✅ Axios instance create karo ek hi jagah config ke liye
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // 👈 cookie/session bhej dega
});

// Agar token localStorage/sessionStorage me store karte ho
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // ya sessionStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ================= APIs =================

// Get all loan products
export const getAllLoanProducts = async () => {
  try {
    const res = await api.get(`/get_all_loan_product`);
    return res.data?.data || [];
  } catch (err) {
    console.error("Error fetching loan products:", err);
    return [];
  }
};

// Get single loan product
export const getLoanProductById = async (id) => {
  try {
    const res = await api.get(`/get_single_loan_product/${id}`);
    return res.data?.data;
  } catch (err) {
    console.error("Error fetching loan product:", err);
    return null;
  }
};

// Create loan product
export const createLoanProduct = async (payload) => {
  try {
    const res = await api.post(`/create_loan_product`, payload);
    return res.data;
  } catch (err) {
    console.error("Error creating loan product:", err);
    return null;
  }
};

// Update loan product
export const updateLoanProduct = async (id, payload) => {
  try {
    const res = await api.put(`/update_loan_product/${id}`, payload);
    return res.data;
  } catch (err) {
    console.error("Error updating loan product:", err);
    return null;
  }
};

// Delete loan product
export const deleteLoanProduct = async (id) => {
  try {
    const res = await api.delete(`/delete_loan_product/${id}`);
    return res.data;
  } catch (err) {
    console.error("Error deleting loan product:", err);
    return null;
  }
};

// Toggle loan product status
export const toggleLoanProductStatus = async (id) => {
  try {
    const res = await api.post(`/${id}/toggle-status`);
    return res.data;
  } catch (err) {
    console.error("Error toggling loan product status:", err);
    return null;
  }
};
