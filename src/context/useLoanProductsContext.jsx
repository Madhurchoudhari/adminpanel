// src/context/useLoanProductsContext.jsx
import { createContext, useContext, useState } from "react";

const LoanProductsContext = createContext();

export const LoanProductsProvider = ({ children }) => {
  const [loanProducts, setLoanProducts] = useState([]);

  return (
    <LoanProductsContext.Provider value={{ loanProducts, setLoanProducts }}>
      {children}
    </LoanProductsContext.Provider>
  );
};

export const useLoanProducts = () => {
  const context = useContext(LoanProductsContext);
  if (!context) {
    throw new Error("useLoanProducts must be used within a LoanProductsProvider");
  }
  return context;
};
