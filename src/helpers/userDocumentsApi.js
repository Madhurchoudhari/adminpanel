import axios from "axios";

const BASE_URL = "https://admin-api.sjamicrofoundation.com/api";

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // cookie based auth
});

// Get all documents
export const getAllDocuments = async () => {
  const res = await api.get("/supportdoc/getall_documents");
  return res.data;
};

// Get document by ID
export const getDocumentById = async (id) => {
  const res = await api.get(`/supportdoc/${id}`);
  return res.data;
};

// Approve document
export const approveDocument = async (id) => {
  const res = await api.put(`/supportdoc/${id}/approve`);
  return res.data;
};

// Reject document
export const rejectDocument = async (id, reason) => {
  const res = await api.put(`/supportdoc/${id}/reject`, { reason });
  return res.data;
};

export default api;
