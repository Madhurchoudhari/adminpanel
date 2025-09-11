"use client";
import { createContext, useContext, useEffect, useState } from "react";
import {
  fetchFinanceSummary,
  fetchMonthlyTrends,
  fetchLoanOverview,
  fetchRepaymentsSummary,
  fetchCustomersSummary,
} from "@/helpers/financials";

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [financeSummary, setFinanceSummary] = useState(null);
  const [monthlyTrends, setMonthlyTrends] = useState(null);
  const [loanOverview, setLoanOverview] = useState(null);
  const [repaymentsSummary, setRepaymentsSummary] = useState(null);
  const [customersSummary, setCustomersSummary] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [
        financeData,
        monthlyTrendData,
        loanOverviewData,
        repaymentData,
        customerData,
      ] = await Promise.all([
        fetchFinanceSummary(),
        fetchMonthlyTrends(),
        fetchLoanOverview(),
        fetchRepaymentsSummary(),
        fetchCustomersSummary(),
      ]);

      setFinanceSummary(financeData);
      setMonthlyTrends(monthlyTrendData);
      setLoanOverview(loanOverviewData);
      setRepaymentsSummary(repaymentData);
      setCustomersSummary(customerData);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      setError("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        financeSummary,
        monthlyTrends,
        loanOverview,
        repaymentsSummary,
        customersSummary,
        loading,
        error,
        reload: loadDashboardData, // manual refresh
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);
