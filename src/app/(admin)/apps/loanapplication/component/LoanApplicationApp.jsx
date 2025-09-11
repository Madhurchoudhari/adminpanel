import { useEffect, useState } from "react";
import {
  getAllLoans,
  approveLoan,
  rejectLoan,
} from "@/helpers/loanApplicationApi";
import {
  Table,
  Button,
  Spinner,
  Form,
  InputGroup,
  Badge,
  Row,
  Col,
  Card,
  Modal,
} from "react-bootstrap";

const LoanApplicationApp = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchId, setSearchId] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // 🔹 Modal state
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [approveAmount, setApproveAmount] = useState("");
  const [rejectRemarks, setRejectRemarks] = useState("");

  const fetchLoans = async () => {
    setLoading(true);
    try {
      const data = await getAllLoans();
      setLoans(data || []);
    } catch (err) {
      console.error("Error fetching loans:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  // ✅ Approve Loan
  const handleApprove = (loan) => {
    setSelectedLoan(loan);
    setApproveAmount(loan.loan_details?.amount || ""); // default
    setShowApproveModal(true);
  };

  const confirmApprove = async () => {
    if (!approveAmount) return;
    await approveLoan(selectedLoan.id, approveAmount);
    setShowApproveModal(false);
    fetchLoans();
  };

  // ✅ Reject Loan
  const handleReject = (loan) => {
    setSelectedLoan(loan);
    setRejectRemarks("");
    setShowRejectModal(true);
  };

  const confirmReject = async () => {
    if (!rejectRemarks) return;
    await rejectLoan(selectedLoan.id, rejectRemarks);
    setShowRejectModal(false);
    fetchLoans();
  };

  // 🔍 Filter + Search
  const filteredLoans = loans.filter((loan) => {
    const matchesId =
      searchId === "" || loan.id.toString().includes(searchId);
    const matchesStatus =
      filterStatus === "all" || loan.status === filterStatus;
    return matchesId && matchesStatus;
  });

  if (loading)
    return (
      <div className="text-center p-4">
        <Spinner animation="border" variant="primary" />
        <p>Loading loan applications...</p>
      </div>
    );

  return (
    <div>
      <h3 className="mb-4">📋 Loan Applications</h3>

      {/* 🔍 Search + Filter */}
      <Card className="mb-3 p-3">
        <Row className="g-2">
          <Col md={6}>
            <InputGroup>
              <Form.Control
                type="number"
                placeholder="Search by Loan ID"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
              />
              <Button variant="secondary" onClick={() => setSearchId("")}>
                Reset
              </Button>
            </InputGroup>
          </Col>
          <Col md={6}>
            <Form.Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="submitted">Submitted</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="pending">Pending</option>
              <option value="disbursed">Disbursed</option>
            </Form.Select>
          </Col>
        </Row>
      </Card>

      {/* 📊 Loan Table */}
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Loan ID</th>
            <th>User ID</th>
            <th>Applicant Name</th>
            <th>Phone</th>
            <th>Loan Product</th>
            <th>Requested Amount</th>
            <th>Approved Amount</th>
            <th>Tenure (Months)</th>
            <th>Interest Rate (%)</th>
            <th>Status</th>
            <th>Application Status</th>
            <th>Purpose</th>
            <th>Remarks</th>
            <th>Applied At</th>
            <th>Approved At</th>
            <th>Rejected At</th>
            <th>Approved By</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredLoans.length === 0 ? (
            <tr>
              <td colSpan={18} className="text-center text-muted">
                No loan applications found.
              </td>
            </tr>
          ) : (
            filteredLoans.map((loan) => (
              <tr key={loan.id}>
                <td>{loan.id}</td>
                <td>{loan.user_id}</td>
                <td>{loan.applicant?.name || "-"}</td>
                <td>{loan.applicant?.phone || "-"}</td>
                <td>{loan.product?.name || "-"}</td>
                <td>₹{loan.loan_details?.amount || "-"}</td>
                <td>₹{loan.loan_details?.amount || "-"}</td>
                <td>{loan.loan_details?.loan_duration_months || "-"}</td>
                <td>{loan.product?.interest_rate || "-"}</td>
                <td>
                  <Badge
                    bg={
                      loan.status === "approved"
                        ? "success"
                        : loan.status === "rejected"
                        ? "danger"
                        : "warning"
                    }
                  >
                    {loan.status}
                  </Badge>
                </td>
                <td>
                  <Badge
                    bg={
                      loan.application_status === "pending"
                        ? "secondary"
                        : loan.application_status === "approved"
                        ? "success"
                        : loan.application_status === "disbursed"
                        ? "info"
                        : "danger"
                    }
                  >
                    {loan.application_status}
                  </Badge>
                </td>
                <td>{loan.loan_details?.loan_purpose || "-"}</td>
                <td>{loan.remarks || "-"}</td>
                <td>
                  {loan.applied_at
                    ? new Date(loan.applied_at).toLocaleString()
                    : "-"}
                </td>
                <td>
                  {loan.approved_at
                    ? new Date(loan.approved_at).toLocaleString()
                    : "-"}
                </td>
                <td>
                  {loan.rejected_at
                    ? new Date(loan.rejected_at).toLocaleString()
                    : "-"}
                </td>
                <td>{loan.approved_by || "-"}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      size="sm"
                      variant="success"
                      onClick={() => handleApprove(loan)}
                      disabled={loan.status === "approved"}
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleReject(loan)}
                      disabled={loan.status === "rejected"}
                    >
                      Reject
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {/* ✅ Approve Modal */}
      <Modal show={showApproveModal} onHide={() => setShowApproveModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Approve Loan</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>
            Approving loan <strong>#{selectedLoan?.id}</strong> for user{" "}
            <strong>{selectedLoan?.applicant?.name}</strong>.
          </p>
          <Form.Group>
            <Form.Label>Approved Amount</Form.Label>
            <Form.Control
              type="number"
              value={approveAmount}
              onChange={(e) => setApproveAmount(e.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowApproveModal(false)}
          >
            Cancel
          </Button>
          <Button variant="success" onClick={confirmApprove}>
            Confirm Approve
          </Button>
        </Modal.Footer>
      </Modal>

      {/* ✅ Reject Modal */}
      <Modal show={showRejectModal} onHide={() => setShowRejectModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Reject Loan</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>
            Rejecting loan <strong>#{selectedLoan?.id}</strong> for user{" "}
            <strong>{selectedLoan?.applicant?.name}</strong>.
          </p>
          <Form.Group>
            <Form.Label>Rejection Remarks</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={rejectRemarks}
              onChange={(e) => setRejectRemarks(e.target.value)}
              placeholder="Enter rejection reason..."
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowRejectModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmReject}>
            Confirm Reject
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default LoanApplicationApp;
