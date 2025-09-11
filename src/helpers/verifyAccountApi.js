import axios from "axios";

// Base URL for your API
const BASE_URL = "https://admin-api.sjamicrofoundation.com/api";


// ✅ Get all loan accounts and find by application ID
export const getAccountDetails = async (applicationId) => {
  try {
    const res = await axios.get(`${BASE_URL}/loan-accounts`, {
      withCredentials: true
    });
    const account = res.data.loan_accounts.find(acc => acc.loan_application_id === applicationId);
    return account;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch account details");
  }
};

// ✅ Verify account by application ID
export const verifyAccountDetails = async (applicationId) => {
  try {
    const res = await axios.put(`${BASE_URL}/loan-accounts/${applicationId}/verify`, null, {
      withCredentials: true,
      headers: { "Content-Type": "application/json" }
    });
    return res.data.account;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to verify account");
  }
};

// ✅ Reject account by application ID and reason
export const rejectAccountDetails = async (applicationId, reason) => {
  try {
    const res = await axios.put(
      `${BASE_URL}/loan-accounts/${applicationId}/reject`,
      { reason },
      {
        withCredentials: true,
        headers: { "Content-Type": "application/json" }
      }
    );
    return res.data.account;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to reject account");
  }
};
