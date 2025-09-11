"use client";
import { createContext, useContext, useEffect, useState } from "react";
import {
  getAllTickets,
  getTicketById,
  respondToTicket,
} from "@/helpers/supportTicketsApi";

const SupportTicketContext = createContext();

export const SupportTicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch all tickets
  const fetchTickets = async () => {
    try {
      setLoading(true);
      const data = await getAllTickets();
      setTickets(data);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch single ticket detail
  const fetchTicketById = async (id) => {
    try {
      setLoading(true);
      const data = await getTicketById(id);
      setSelectedTicket(data);
    } catch (error) {
      console.error("Error fetching ticket:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Respond to a ticket
  const updateTicket = async (id, body) => {
    try {
      setLoading(true);
      const updated = await respondToTicket(id, body);

      // update tickets list after response
      setTickets((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
      );

      return updated;
    } catch (error) {
      console.error("Error updating ticket:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  return (
    <SupportTicketContext.Provider
      value={{
        tickets,
        selectedTicket,
        loading,
        fetchTickets,
        fetchTicketById,
        updateTicket,
      }}
    >
      {children}
    </SupportTicketContext.Provider>
  );
};

export const useSupportTickets = () => useContext(SupportTicketContext);
