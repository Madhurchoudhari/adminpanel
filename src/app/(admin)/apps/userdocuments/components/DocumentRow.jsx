import { useState } from "react";
import DocumentActions from "./DocumentActions";

const DocumentRow = ({ doc }) => {
  const [status, setStatus] = useState(doc.status || "pending");

  return (
    <tr>
      <td>{doc.id}</td>
      <td>{doc.full_name}</td>
      <td>{doc.email}</td>
      <td>{status}</td>
      <td>
        <DocumentActions doc={doc} setStatus={setStatus} />
      </td>
    </tr>
  );
};

export default DocumentRow;
