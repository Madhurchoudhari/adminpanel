import { Table, Spinner, Button } from "react-bootstrap";
import { useUserDocuments } from "@/context/useUserDocumentContext";

const UserDocumentsApp = () => {
  const { documents, loading, approveDoc, rejectDoc } = useUserDocuments();

  if (loading) return <Spinner animation="border" />;

  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>ID</th>
          <th>User</th>
          <th>Email</th>
          <th>Aadhar Front</th>
          <th>Aadhar Back</th>
          <th>Proof Income</th>
          <th>Proof Address</th>
          <th>Additional Doc</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {documents.map((doc) => (
          <tr key={doc.id}>
            <td>{doc.id}</td>
            <td>{doc.full_name}</td>
            <td>{doc.email}</td>
            <td>
              {doc.aadhar_front ? (
                <a
                  href={`https://api.sjamicrofoundation.com/uploads/${doc.aadhar_front}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View
                </a>
              ) : (
                "N/A"
              )}
            </td>
            <td>
              {doc.aadhar_back ? (
                <a
                  href={`https://api.sjamicrofoundation.com/uploads/${doc.aadhar_back}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View
                </a>
              ) : (
                "N/A"
              )}
            </td>
            <td>
              {doc.proof_income ? (
                <a
                  href={`https://api.sjamicrofoundation.com/uploads/${doc.proof_income}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View
                </a>
              ) : (
                "N/A"
              )}
            </td>
            <td>
              {doc.proof_address ? (
                <a
                  href={`https://api.sjamicrofoundation.com/uploads/${doc.proof_address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View
                </a>
              ) : (
                "N/A"
              )}
            </td>
            <td>
              {doc.additional_doc ? (
                <a
                  href={`https://api.sjamicrofoundation.com/uploads/${doc.additional_doc}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View
                </a>
              ) : (
                "N/A"
              )}
            </td>
            <td>{doc.status || "Pending"}</td>
            <td>
              <Button
                variant="success"
                size="sm"
                onClick={() => approveDoc(doc.id)}
              >
                Approve
              </Button>{" "}
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  const reason = prompt("Enter rejection reason:");
                  if (reason) rejectDoc(doc.id, reason);
                }}
              >
                Reject
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default UserDocumentsApp;
