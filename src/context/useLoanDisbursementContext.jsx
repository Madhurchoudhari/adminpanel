import React, { createContext, useContext, useState } from "react";
import {
  viewDisbursementInfo,
  viewEmiSchedule,
  disburseLoan,
  getAllRepaymentsForLoan,
  getEmiSummary,
} from "@/helpers/loanDisbursementApi"; // helper file

const LoanDisbursementContext = createContext();

export const LoanDisbursementProvider = ({ children }) => {
  const [loadingCount, setLoadingCount] = useState(0); // multiple API calls handle karne ke liye
  const [error, setError] = useState(null);

  const [disbursementInfo, setDisbursementInfo] = useState(null);
  const [emiSchedule, setEmiSchedule] = useState([]);
  const [allRepayments, setAllRepayments] = useState([]);
  const [emiSummary, setEmiSummary] = useState(null);

  // ✅ Generic loader
  const setLoading = (isLoading) => {
    setLoadingCount((prev) =>
      isLoading ? prev + 1 : Math.max(prev - 1, 0)
    );
  };

  const isLoading = loadingCount > 0;

  // ✅ Disburse Loan
const handleDisburseLoan = async (payload) => {
  if (!payload || !payload.loan_application_id) {
    setError("Invalid loan payload: loan_application_id is required");
    return;
  }

  setLoading(true);
  setError(null);

  try {
    // 1. Backend API call to disburse loan
    const data = await disburseLoan(payload);

    // 2. Refresh all dependent data
    await Promise.allSettled([
      fetchDisbursementInfo(payload.loan_application_id),
      fetchEmiSchedule(payload.loan_application_id),
      fetchRepayments(payload.loan_application_id),
      fetchEmiSummary(payload.loan_application_id),
    ]);

    return data;
  } catch (err) {
    console.error("Error disbursing loan:", err);
    setError(err.message || "Something went wrong while disbursing loan");
    throw err;
  } finally {
    setLoading(false);
  }
};


  // ✅ View Disbursement Info
  const fetchDisbursementInfo = async (loanId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await viewDisbursementInfo(Number(loanId));
      if (!data) throw new Error("No disbursement info found");
      setDisbursementInfo(Array.isArray(data) ? data[0] : data);
      return data;
    } catch (err) {
      console.error("Error fetching disbursement info", err);
      setError(err.message || "Failed to fetch disbursement info");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // ✅ EMI Schedule
 // ✅ EMI Schedule
const fetchEmiSchedule = async (loanId) => {
  setLoading(true);
  setError(null);
  try {
    const data = await viewEmiSchedule(Number(loanId));

    // backend se response directly array hai
    setEmiSchedule(Array.isArray(data) ? data : []);
    return data;
  } catch (err) {
    console.error("Error fetching EMI schedule", err);
    setError(err.message || "Failed to fetch EMI schedule");
    return [];
  } finally {
    setLoading(false);
  }
};

  // ✅ All Repayments
  const fetchRepayments = async (loanId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllRepaymentsForLoan(Number(loanId));
      setAllRepayments(Array.isArray(data) ? data : []);
      return data;
    } catch (err) {
      console.error("Error fetching repayments", err);
      setError(err.message || "Failed to fetch repayments");
      return [];
    } finally {
      setLoading(false);
    }
  };

  // ✅ EMI Summary
const fetchEmiSummary = async (loanId) => {
  setLoading(true);
  setError(null);
  try {
    const data = await getEmiSummary(Number(loanId));

    if (data) {
      const normalized = {
        loanId: data.loan_id,
        stats: {
          paidCount: Number(data.stats?.paid_count ?? 0),
          pendingCount: Number(data.stats?.pending_count ?? 0),
          pendingAmount: parseFloat(data.stats?.pending_amount ?? 0),
        },
        nextEmi: data.next_emi
          ? {
              id: data.next_emi.id,
              emiNumber: data.next_emi.emi_number,
              dueDate: data.next_emi.due_date,
              principal: parseFloat(data.next_emi.principal_amount),
              interest: parseFloat(data.next_emi.interest_amount),
              total: parseFloat(data.next_emi.total_amount),
              status: data.next_emi.status,
            }
          : null,
      };

      setEmiSummary(normalized);
      return normalized;
    }

    return null;
  } catch (err) {
    console.error("Error fetching EMI summary", err);
    setError(err.message || "Failed to fetch EMI summary");
    return null;
  } finally {
    setLoading(false);
  }
};


  return (
    <LoanDisbursementContext.Provider
      value={{
        loading: isLoading,
        error,
        disbursementInfo,
        emiSchedule,
        allRepayments,
        emiSummary,
        handleDisburseLoan,
        fetchDisbursementInfo,
        fetchEmiSchedule,
        fetchRepayments,
        fetchEmiSummary,
      }}
    >
      {children}
    </LoanDisbursementContext.Provider>
  );
};

export const useLoanDisbursement = () => useContext(LoanDisbursementContext);
