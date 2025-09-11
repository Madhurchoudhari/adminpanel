import axios from "axios";

const API_BASE = "https://admin-api.sjamicrofoundation.com/api";

// ✅ Get all loans
export const getAllLoans = async () => {
  const res = await axios.get(`${API_BASE}/get_all_loans`, { withCredentials: true });
  return res.data.data;
};

// ✅ Get loan by ID
export const getLoanById = async (id) => {
  const res = await axios.get(`${API_BASE}/get_single_loan/${id}`, { withCredentials: true });
  return res.data.data;
};

// ✅ Get loan by User ID
export const getLoanByUserId = async (userId) => {
  const res = await axios.get(`${API_BASE}/user/${userId}`, { withCredentials: true });
  return res.data.data;
};

// ✅ Search loans by loanId or userId
export const searchLoans = async (query) => {
  const res = await axios.get(`${API_BASE}/search`, {
    params: { q: query },
    withCredentials: true,
  });
  return res.data.data;
};

// ✅ Get loan stats (approved, rejected, pending)
export const getLoanStats = async () => {
  const res = await axios.get(`${API_BASE}/stats`, { withCredentials: true });
  return res.data.data;
};

// ✅ Update loan status (approve/reject/pending)
export const updateLoanStatus = async (id, body) => {
  const res = await axios.put(`${API_BASE}/${id}/status`, body, { withCredentials: true });
  return res.data;
};

// ✅ Approve loan (alternate guess)
export const approveLoan = async (id, amount) => {
  const res = await axios.put(
    `${API_BASE}/loan/${id}/approve`,   // 👈 check karo yeh
    { amount },
    { withCredentials: true }
  );
  return res.data;
};

// ✅ Reject loan (alternate guess)
export const rejectLoan = async (id, remarks) => {
  const res = await axios.put(
    `${API_BASE}/admin/loan/${id}/reject`,   // 👈 check karo yeh
    { remarks },
    { withCredentials: true }
  );
  return res.data;
};

