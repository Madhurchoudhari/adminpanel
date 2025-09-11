import React, { createContext, useContext, useState } from "react";
import { getAccountDetails, verifyAccountDetails, rejectAccountDetails } from "@/helpers/verifyAccountApi";

const VerifyAccountContext = createContext();

export const VerifyAccountProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [account, setAccount] = useState(null);
  const [error, setError] = useState("");

  const fetchAccount = async (applicationId) => {
    try {
      setLoading(true);
      setError("");
      const acc = await getAccountDetails(applicationId);
      setAccount(acc);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const verifyAccount = async (applicationId) => {
    try {
      setLoading(true);
      setError("");
      const updatedAccount = await verifyAccountDetails(applicationId);
      setAccount(updatedAccount);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const rejectAccount = async (applicationId, reason) => {
    try {
      setLoading(true);
      setError("");
      const updatedAccount = await rejectAccountDetails(applicationId, reason);
      setAccount(updatedAccount);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <VerifyAccountContext.Provider value={{ loading, account, error, fetchAccount, verifyAccount, rejectAccount }}>
      {children}
    </VerifyAccountContext.Provider>
  );
};

export const useVerifyAccount = () => useContext(VerifyAccountContext);
