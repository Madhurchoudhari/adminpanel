// src/api/kycApi.js
import axios from "axios";

const BASE_URL = "https://admin-api.sjamicrofoundation.com/api/kyc";

export const verifyKyc = async (userId) => {
return axios.put(`${BASE_URL}/verify/${userId}`, {}, { withCredentials: true });
};

export const rejectKyc = async (userId, reason) => {
return axios.put(`${BASE_URL}/reject/${userId}`, { reason }, { withCredentials: true });
};
