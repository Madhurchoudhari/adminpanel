import { Row } from "react-bootstrap";
import PageMetaData from "@/components/PageTitle";
import { DashboardProvider } from "@/context/useDashboardContext";
import FinancialsApp from "./components/financialsApp";

const FinancialsPage = () => {
  return (
    <>
      <PageMetaData title="Financial Dashboard" />
      <Row className="g-1">
        <DashboardProvider>
          <FinancialsApp />
        </DashboardProvider>
      </Row>
    </>
  );
};

export default FinancialsPage;
