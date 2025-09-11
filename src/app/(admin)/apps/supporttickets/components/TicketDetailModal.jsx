"use client";
import React, { useEffect, useState } from "react";
import { Modal, Button, Form, Spinner } from "react-bootstrap";
import { getTicketById, respondToTicket } from "@/helpers/supportTicketsApi";
import { useSupportTickets } from "@/context/useSupportTicketContext";

const TicketDetailModal = ({ ticketId, onClose }) => {
  const [ticket, setTicket] = useState(null);
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const { fetchTickets } = useSupportTickets();

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        setLoading(true);
        const data = await getTicketById(ticketId);
        setTicket(data);
      } catch (err) {
        console.error("Error fetching ticket:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTicket();
  }, [ticketId]);

  const handleRespond = async () => {
    try {
      setLoading(true);
      await respondToTicket(ticketId, {
        status: "Resolved",
        response: response,
      });
      fetchTickets(); // refresh list
      onClose();
    } catch (err) {
      console.error("Error responding:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !ticket) return <Spinner animation="border" />;

  return (
    <Modal show onHide={onClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Ticket Detail</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {ticket && (
          <>
            <h5>{ticket.subject}</h5>
            <p>{ticket.message}</p>
            <small>Status: {ticket.status}</small>
            <hr />
            <Form>
              <Form.Group>
                <Form.Label>Response</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={response}
                  onChange={(e) => setResponse(e.target.value)}
                  placeholder="Write your response here..."
                />
              </Form.Group>
            </Form>
          </>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
        <Button
          variant="success"
          onClick={handleRespond}
          disabled={!response || loading}
        >
          {loading ? "Sending..." : "Send Response"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default TicketDetailModal;
