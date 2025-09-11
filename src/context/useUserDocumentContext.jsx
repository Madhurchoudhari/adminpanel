import { createContext, useContext, useState, useEffect } from "react";
import { getAllDocuments, approveDocument, rejectDocument } from "@/helpers/userDocumentsApi";

const UserDocumentsContext = createContext();

export const UserDocumentsProvider = ({ children }) => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDocuments = async () => {
    setLoading(true);
    try {
      const res = await getAllDocuments();
      setDocuments(res.data || []);
    } catch (err) {
      console.error("Error fetching documents:", err);
    }
    setLoading(false);
  };

  const approveDoc = async (id) => {
    try {
      await approveDocument(id);
      fetchDocuments(); // refresh list
    } catch (err) {
      console.error("Error approving document:", err);
    }
  };

  const rejectDoc = async (id, reason) => {
    try {
      await rejectDocument(id, reason);
      fetchDocuments(); // refresh list
    } catch (err) {
      console.error("Error rejecting document:", err);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  return (
    <UserDocumentsContext.Provider
      value={{ documents, loading, approveDoc, rejectDoc, fetchDocuments }}
    >
      {children}
    </UserDocumentsContext.Provider>
  );
};

export const useUserDocuments = () => useContext(UserDocumentsContext);
