import React, { createContext, useContext, useState, useEffect } from "react";
import {
  getAllLoans,
  getLoanById,
  getLoanByUserId,
  searchLoans,
  getLoanStats,
  updateLoanStatus,
  approveLoan,
  rejectLoan,
} from "@/helpers/loanApplicationApi";

// Context create
const LoanApplicationContext = createContext();

// Provider component
export const LoanApplicationProvider = ({ children }) => {
  const [loans, setLoans] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Get all loans
  const fetchLoans = async () => {
    setLoading(true);
    try {
      const data = await getAllLoans();
      setLoans(data || []);
    } catch (error) {
      console.error("Error fetching loans:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Get stats
  const fetchStats = async () => {
    try {
      const data = await getLoanStats();
      setStats(data || null);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  // ✅ Get by loanId
  const fetchLoanById = async (id) => {
    try {
      return await getLoanById(id);
    } catch (error) {
      console.error("Error fetching loan by ID:", error);
    }
  };

  // ✅ Get by userId
  const fetchLoanByUserId = async (userId) => {
    try {
      return await getLoanByUserId(userId);
    } catch (error) {
      console.error("Error fetching loan by user:", error);
    }
  };

  // ✅ Search
  const searchLoan = async (query) => {
    try {
      return await searchLoans(query);
    } catch (error) {
      console.error("Error searching loans:", error);
    }
  };

  // ✅ Update status
  const changeLoanStatus = async (id, status, remarks) => {
    try {
      await updateLoanStatus(id, { status, remarks });
      fetchLoans();
      fetchStats();
    } catch (error) {
      console.error("Error updating loan status:", error);
    }
  };

  // ✅ Approve Loan
  const handleApproveLoan = async (id, amount) => {
    try {
      await approveLoan(id, amount);
      fetchLoans();
      fetchStats();
    } catch (error) {
      console.error("Error approving loan:", error);
    }
  };

  // ✅ Reject Loan
  const handleRejectLoan = async (id, remarks) => {
    try {
      await rejectLoan(id, remarks);
      fetchLoans();
      fetchStats();
    } catch (error) {
      console.error("Error rejecting loan:", error);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchLoans();
    fetchStats();
  }, []);

  return (
    <LoanApplicationContext.Provider
      value={{
        loans,
        stats,
        loading,
        fetchLoans,
        fetchStats,
        fetchLoanById,
        fetchLoanByUserId,
        searchLoan,
        changeLoanStatus,
        handleApproveLoan,
        handleRejectLoan,
      }}
    >
      {children}
    </LoanApplicationContext.Provider>
  );
};

// Hook to use context
export const useLoanApplication = () => useContext(LoanApplicationContext);
