import axios from "axios";

const API_URL = "https://admin-api.sjamicrofoundation.com/api";

export const getAllCreditScores = async () => {
  const res = await axios.get(`${API_URL}/getall-credit-scores`, { withCredentials: true });
  return res.data.credit_scores || [];
};

export const getCreditScoreById = async (id) => {
  const res = await axios.get(`${API_URL}/credit-scores/${id}`, { withCredentials: true });
  return res.data;
};

export const createCreditScore = async (payload) => {
  const res = await axios.post(`${API_URL}/create-credit-scores`, payload, { withCredentials: true });
  return res.data;
};

export const updateCreditScore = async (id, payload) => {
  const res = await axios.put(`${API_URL}/credit-scores/${id}`, payload, { withCredentials: true });
  return res.data;
};

export const deleteCreditScore = async (id) => {
  const res = await axios.delete(`${API_URL}/credit-scores/${id}`, { withCredentials: true });
  return res.data;
};
