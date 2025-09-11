import axios from "axios";

const API_BASE = "https://admin-api.sjamicrofoundation.com/api";

// ✅ View disbursement info
export const viewDisbursementInfo = async (loanId) => {
  const res = await axios.get(`${API_BASE}/loan/disbursement/info/${loanId}`, {
    withCredentials: true,
  });
  // backend me structure { disbursement: {...} } aa raha hai
  return res.data;
};

// ✅ View EMI schedule
export const viewEmiSchedule = async (loanId) => {
  const res = await axios.get(`${API_BASE}/loan/repayments/schedule/${loanId}`, {
    withCredentials: true,
  });
  // assume backend sends { repayments: [] }
  return res.data || [];
};



// ✅ Disburse loan
export const disburseLoan = async (payload) => {
  const res = await axios.post(`${API_BASE}/loan/disburse`, payload, {
    withCredentials: true,
  });
  return res.data;
};

// ✅ Get all repayments for a loan
export const getAllRepaymentsForLoan = async (loanId) => {
  const res = await axios.get(`${API_BASE}/loan/repayments/all/${loanId}`, {
    withCredentials: true,
  });
  // assume backend sends { repayments: [] }
  return res.data.repayments || [];
};

// ✅ Get EMI summary
export const getEmiSummary = async (loanId) => {
  const res = await axios.get(`${API_BASE}/loan/repayments/summary/${loanId}`, {
    withCredentials: true,
  });
  // assume backend sends { summary: {...} }
  return res.data;
};
