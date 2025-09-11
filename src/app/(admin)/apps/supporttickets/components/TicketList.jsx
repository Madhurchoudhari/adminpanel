"use client";
import React, { useState } from "react";
import { Table, Button, Spinner, Form, Row, Col } from "react-bootstrap";
import { useSupportTickets } from "@/context/useSupportTicketContext";
import TicketDetailModal from "./TicketDetailModal";

const TicketList = () => {
  const { tickets, loading } = useSupportTickets();
  const [selectedTicket, setSelectedTicket] = useState(null);

  // 🔍 Search & Filter states
  const [searchUserId, setSearchUserId] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  if (loading) return <Spinner animation="border" />;

  if (!tickets.length) return <p>No support tickets found.</p>;

  // ✅ Apply Search & Filter
  const filteredTickets = tickets.filter((ticket) => {
    const matchesUserId = searchUserId
      ? ticket.user_id.toString().includes(searchUserId)
      : true;

    const matchesStatus =
      statusFilter === "All" ? true : ticket.status === statusFilter;

    return matchesUserId && matchesStatus;
  });

  return (
    <>
      {/* 🔍 Search + Filter Controls */}
      <Row className="mb-3">
        <Col md={4}>
          <Form.Control
            type="text"
            placeholder="Search by User ID"
            value={searchUserId}
            onChange={(e) => setSearchUserId(e.target.value)}
          />
        </Col>
        <Col md={3}>
          <Form.Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Resolved">Resolved</option>
          </Form.Select>
        </Col>
      </Row>

      {/* ✅ Tickets Table */}
      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>Subject</th>
            <th>Message</th>
            <th>Status</th>
            <th>Created At</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredTickets.length > 0 ? (
            filteredTickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>{ticket.id}</td>
                <td>{ticket.user_id}</td>
                <td>{ticket.subject}</td>
                <td>{ticket.message}</td>
                <td>
                  <span
                    className={`badge ${
                      ticket.status === "Resolved"
                        ? "bg-success"
                        : ticket.status === "Pending"
                        ? "bg-warning text-dark"
                        : "bg-secondary"
                    }`}
                  >
                    {ticket.status}
                  </span>
                </td>
                <td>{new Date(ticket.created_at).toLocaleString()}</td>
                <td>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setSelectedTicket(ticket.id)}
                  >
                    View / Respond
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                No tickets found
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      {selectedTicket && (
        <TicketDetailModal
          ticketId={selectedTicket}
          onClose={() => setSelectedTicket(null)}
        />
      )}
    </>
  );
};

export default TicketList;
