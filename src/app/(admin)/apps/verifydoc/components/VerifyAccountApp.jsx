import React, { useEffect } from "react";
import { useVerifyAccount } from "@/context/useAccountVerifyContext";

const VerifyAccountApp = () => {
  const { account, error, loading, fetchAccount, verifyAccount, rejectAccount } = useVerifyAccount();
  const applicationId = 1; // replace dynamically if needed

  useEffect(() => {
    fetchAccount(applicationId);
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!account) return <div>No account found</div>;

  return (
    <div>
      <h2>{account.full_name}</h2>
      <p>Amount: {account.amount}</p>
      <p>Status: {account.verified ? "Verified" : "Not Verified"}</p>

      <button onClick={() => verifyAccount(account.loan_application_id)}>Verify</button>
      <button onClick={() => rejectAccount(account.loan_application_id, "Incorrect details")}>Reject</button>
    </div>
  );
};

export default VerifyAccountApp;
