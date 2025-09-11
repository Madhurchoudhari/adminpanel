import { Row } from "react-bootstrap";
import PageMetaData from "@/components/PageTitle";
import { UserDocumentsProvider } from "@/context/useUserDocumentContext"; 
import UserDocumentsApp from "./components/UserDocumentsApp";

const UserDocumentsPage = () => {
  return (
    <>
      <PageMetaData title="User Documents" />
      <Row className="g-1">
        
          <UserDocumentsProvider>
            <UserDocumentsApp />
          </UserDocumentsProvider>
        
      </Row>
    </>
  );
};

export default UserDocumentsPage;
