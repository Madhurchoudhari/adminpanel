import { Row } from "react-bootstrap";
import PageMetaData from "@/components/PageTitle";
import { LoanApplicationProvider } from "@/context/useLoanApplicationContext"; 
import LoanApplicationApp from "./component/LoanApplicationApp";

const LoanApplicationPage = () => {
  return (
    <>
      <PageMetaData title="Notifications" />
      <Row className="g-1">
        <LoanApplicationProvider>
          <LoanApplicationApp />
        </LoanApplicationProvider>
      </Row>
    </>
  );
};

export default LoanApplicationPage;
