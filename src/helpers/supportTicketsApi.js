import axios from "axios";

const API_BASE = "https://admin-api.sjamicrofoundation.com/api/support-tickets";

// ✅ Get all tickets
export const getAllTickets = async () => {
  const res = await axios.get(`${API_BASE}/getall`, { withCredentials: true });
  return res.data.tickets; // tickets array aata hai
};

// ✅ Get ticket by ID
export const getTicketById = async (id) => {
  const res = await axios.get(`${API_BASE}/${id}`, { withCredentials: true });
  return res.data; // ek ticket ka object aata hai
};

export const respondToTicket = async (id, body) => {
  const res = await axios.put(
    `${API_BASE}/${id}`,
    body,
    {
      withCredentials: true,
      headers: { "Content-Type": "application/json" }, // ✅ force JSON
    }
  );
  return res.data;
};
