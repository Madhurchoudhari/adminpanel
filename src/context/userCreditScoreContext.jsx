import { createContext, useContext } from "react";
import useCreditScoreData from "../app/(admin)/apps/credit-score/components/userCreditScoreData";

const CreditScoreContext = createContext();

export const CreditScoreProvider = ({ children }) => {
  const value = useCreditScoreData();
  return (
    <CreditScoreContext.Provider value={value}>
      {children}
    </CreditScoreContext.Provider>
  );
};

export const useCreditScoreContext = () => {
  return useContext(CreditScoreContext);
};
