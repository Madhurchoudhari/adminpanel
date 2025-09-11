import { Row } from "react-bootstrap";
import PageMetaData from "@/components/PageTitle";
import { LoanDisbursementProvider } from "@/context/useLoanDisbursementContext";
import LoanDisbursementApp from "./components/LoanDisbursementApp";

const LoanDisbursementPage = () => {
  return (
    <>
      <PageMetaData title="Loan Disbursement" />
      <Row>
        <LoanDisbursementProvider>
          <LoanDisbursementApp />
        </LoanDisbursementProvider>
      </Row>
    </>
  );
};

export default LoanDisbursementPage;
