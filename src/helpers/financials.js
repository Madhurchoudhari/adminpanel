// src/api/financials.js
import axios from "axios";

const BASE_URL = "https://admin-api.sjamicrofoundation.com/api";

// Finance Summary
export const fetchFinanceSummary = async () => {
  const res = await axios.get(`${BASE_URL}/finance`, { withCredentials: true });
  return res.data;
};

// Monthly Trends
export const fetchMonthlyTrends = async () => {
  const res = await axios.get(`${BASE_URL}/monthly-trends`, { withCredentials: true });
  return res.data;
};

// Loan Overview
export const fetchLoanOverview = async () => {
  const res = await axios.get(`${BASE_URL}/loan-overview`, { withCredentials: true });
  return res.data;
};

// Repayments Summary
export const fetchRepaymentsSummary = async () => {
  const res = await axios.get(`${BASE_URL}/repayments`, { withCredentials: true });
  return res.data;
};

// Customers Summary
export const fetchCustomersSummary = async () => {
  const res = await axios.get(`${BASE_URL}/customers`, { withCredentials: true });
  return res.data;
};
