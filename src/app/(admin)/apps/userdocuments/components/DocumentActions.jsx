import { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useUserDocuments } from "@/context/useUserDocumentContext";

const DocumentActions = ({ doc, setStatus }) => {
  const { approveDoc, rejectDoc } = useUserDocuments();
  const [reason, setReason] = useState("");

  const handleApprove = async () => {
    await approveDoc(doc.id);
    setStatus("approved");
  };

  const handleReject = async () => {
    if (!reason) return alert("Please provide rejection reason");
    await rejectDoc(doc.id, reason);
    setStatus("rejected");
  };

  return (
    <div className="d-flex flex-column gap-1">
      <Button size="sm" variant="success" onClick={handleApprove}>
        Approve
      </Button>
      <Form.Control
        size="sm"
        type="text"
        placeholder="Rejection reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />
      <Button size="sm" variant="danger" onClick={handleReject}>
        Reject
      </Button>
    </div>
  );
};

export default DocumentActions;
