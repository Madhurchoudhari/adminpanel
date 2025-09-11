import { Row } from "react-bootstrap";
import PageMetaData from "@/components/PageTitle";
import { SupportTicketProvider } from "@/context/useSupportTicketContext";
import SupportTicketApp from "./components/SupportticketApp";

const SupportTicketPage = () => {
  return (
    <>
      <PageMetaData title="Support Tickets" />
      <Row className="g-1">
        <SupportTicketProvider>
          <SupportTicketApp />
        </SupportTicketProvider>
      </Row>
    </>
  );
};

export default SupportTicketPage;
