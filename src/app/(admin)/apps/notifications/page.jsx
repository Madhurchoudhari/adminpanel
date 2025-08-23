import { Row } from "react-bootstrap";
import PageMetaData from "@/components/PageTitle";
import { NotificationProvider } from "@/context/useNotificationContext"; 
import NotificationApp from "./components/NotificationsApp";

const NotificationsPage = () => {
  return (
    <>
      <PageMetaData title="Notifications" />
      <Row className="g-1">
        <NotificationProvider>
          <NotificationApp />
        </NotificationProvider>
      </Row>
    </>
  );
};

export default NotificationsPage;
