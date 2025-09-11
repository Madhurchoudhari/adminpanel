// pages/VerifyAccountPage.jsx

import { VerifyAccountProvider } from "@/context/useAccountVerifyContext";
import VerifyAccountApp from "../verifydoc/components/VerifyAccountApp";

const VerifyAccountPage = () => {
  const applicationId = 1; // Replace with dynamic ID if needed, e.g. from router params

  return (
    <VerifyAccountProvider>
      <VerifyAccountApp/>
    </VerifyAccountProvider>
  );
};

export default VerifyAccountPage;
