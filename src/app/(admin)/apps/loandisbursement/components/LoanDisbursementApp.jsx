import { useState } from "react";
import {
  Button,
  Table,
  Spinner,
  Modal,
  Form,
  Card,
  Row,
  Col,
  Badge,
} from "react-bootstrap";
import { useLoanDisbursement } from "@/context/useLoanDisbursementContext";

const LoanDisbursementApp = () => {
  const {
    disbursementInfo,
    emiSchedule,
    allRepayments,
    emiSummary,
    loading,
    fetchDisbursementInfo,
    fetchEmiSchedule,
    fetchRepayments,
    fetchEmiSummary,
    handleDisburseLoan,
  } = useLoanDisbursement();

  const [loanId, setLoanId] = useState("");
  const [showDisburseModal, setShowDisburseModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [activeView, setActiveView] = useState(null); // Track which view is active

  const [form, setForm] = useState({
    loan_application_id: ""

  });

  const resetForm = () => {
    setForm({
      loan_application_id: ""
    
    });
  };

  const handleDisburse = async () => {
    try {
      setSubmitting(true);
      await handleDisburseLoan(form);
      setShowDisburseModal(false);
      resetForm();
    } catch (err) {
      console.error("Error disbursing loan:", err);
      alert("Loan disbursement failed. Please check console.");
    } finally {
      setSubmitting(false);
    }
  };

  // Handler functions that set the active view and clear previous data
  const handleFetchDisbursementInfo = async (id) => {
    setActiveView("disbursementInfo");
    await fetchDisbursementInfo(id);
  };

  const handleFetchEmiSchedule = async (id) => {
    setActiveView("emiSchedule");
    await fetchEmiSchedule(id);
  };

  const handleFetchRepayments = async (id) => {
    setActiveView("repayments");
    await fetchRepayments(id);
  };

  const handleFetchEmiSummary = async (id) => {
    setActiveView("emiSummary");
    await fetchEmiSummary(id);
  };

  const handleClear = () => {
    setLoanId("");
    resetForm();
    setActiveView(null);
  };

  if (loading)
    return (
      <div className="text-center p-4">
        <Spinner animation="border" />
        <p>Loading...</p>
      </div>
    );

  return (
    <div>
      <h3 className="mb-3">Loan Disbursement Management</h3>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Control
            type="number"
            placeholder="Enter Loan ID"
            value={loanId}
            onChange={(e) => setLoanId(e.target.value)}
          />
        </Col>
        <Col md={6}>
          <div className="d-flex flex-wrap gap-2">
            <Button 
              onClick={() => handleFetchDisbursementInfo(loanId)}
              disabled={!loanId}
            >
              View Disbursement Info
            </Button>
            <Button 
              onClick={() => handleFetchEmiSchedule(loanId)}
              disabled={!loanId}
            >
              View EMI Schedule
            </Button>
            <Button 
              onClick={() => handleFetchRepayments(loanId)}
              disabled={!loanId}
            >
              View Repayments
            </Button>
            <Button 
              onClick={() => handleFetchEmiSummary(loanId)}
              disabled={!loanId}
            >
              View EMI Summary
            </Button>
            <Button 
              variant="success" 
              onClick={() => setShowDisburseModal(true)}
            >
              Disburse Loan
            </Button>
            <Button
              variant="danger"
              onClick={handleClear}
            >
              Clear
            </Button>
          </div>
        </Col>
      </Row>

      {/* ✅ Disbursement Info - Only show if this is the active view */}
      {activeView === "disbursementInfo" && disbursementInfo && (
        <Card className="mb-3 p-3">
          <h5>Disbursement Info</h5>
          <Table striped bordered>
            <tbody>
              <tr>
                <th>ID</th>
                <td>{disbursementInfo.id}</td>
              </tr>
              <tr>
                <th>Loan Application ID</th>
                <td>{disbursementInfo.loan_application_id}</td>
              </tr>
              <tr>
                <th>Disbursed Amount</th>
                <td>₹{disbursementInfo.disbursed_amount}</td>
              </tr>
              <tr>
                <th>Disbursed Date</th>
                <td>
                  {disbursementInfo.disbursed_date
                    ? new Date(disbursementInfo.disbursed_date).toLocaleDateString()
                    : "N/A"}
                </td>
              </tr>
              <tr>
                <th>Disbursed By</th>
                <td>{disbursementInfo.disbursed_by}</td>
              </tr>
              <tr>
                <th>Bank Account</th>
                <td>{disbursementInfo.bank_account}</td>
              </tr>
              <tr>
                <th>IFSC Code</th>
                <td>{disbursementInfo.ifsc_code}</td>
              </tr>
              <tr>
                <th>Repayment Method</th>
                <td>{disbursementInfo.repayment_method}</td>
              </tr>
              <tr>
                <th>Created At</th>
                <td>
                  {disbursementInfo.created_at
                    ? new Date(disbursementInfo.created_at).toLocaleString()
                    : "N/A"}
                </td>
              </tr>
            </tbody>
          </Table>
        </Card>
      )}

     {/* ✅ EMI Schedule - Only show if this is the active view */}
{activeView === "emiSchedule" && emiSchedule?.length > 0 && (
  <Card className="mb-3 p-3">
    <h5>EMI Schedule</h5>
    <Table striped bordered>
      <thead>
        <tr>
          <th>Installment #</th>
          <th>Due Date</th>
          <th>Principal</th>
          <th>Interest</th>
          <th>Total Amount</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {emiSchedule.map((emi) => (
          <tr key={emi.id}>
            <td>{emi.emi_number}</td>
            <td>
              {emi.due_date
                ? new Date(emi.due_date).toLocaleDateString()
                : "N/A"}
            </td>
            <td>₹{emi.principal_amount}</td>
            <td>₹{emi.interest_amount}</td>
            <td>₹{emi.total_amount}</td>
            <td>
              <Badge bg={emi.status === "paid" ? "success" : "warning"}>
                {emi.status}
              </Badge>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  </Card>
)}

      {/* ✅ Repayments - Only show if this is the active view */}
      {activeView === "repayments" && allRepayments?.length > 0 && (
        <Card className="mb-3 p-3">
          <h5>Repayments</h5>
          <Table striped bordered>
            <thead>
              <tr>
                <th>EMI No</th>
                <th>Due Date</th>
                <th>Principal</th>
                <th>Interest</th>
                <th>Total</th>
                <th>Status</th>
                <th>Paid At</th>
                <th>Penalty</th>
              </tr>
            </thead>
            <tbody>
              {allRepayments.map((r) => (
                <tr key={r.id}>
                  <td>{r.emi_number}</td>
                  <td>
                    {r.due_date
                      ? new Date(r.due_date).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td>₹{parseFloat(r.principal_amount).toFixed(2)}</td>
                  <td>₹{parseFloat(r.interest_amount).toFixed(2)}</td>
                  <td>₹{parseFloat(r.total_amount).toFixed(2)}</td>
                  <td>{r.status}</td>
                  <td>
                    {r.paid_at
                      ? new Date(r.paid_at).toLocaleDateString()
                      : "Not Paid"}
                  </td>
                  <td>₹{parseFloat(r.penalty_amount).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      )}

    {/* ✅ EMI Summary - Only show if this is the active view */}
{activeView === "emiSummary" && emiSummary && (
  <>
    <Card className="mb-3 p-3">
      <h5>EMI Summary</h5>
      <p>
        <strong>Paid EMIs:</strong> {emiSummary.stats.paidCount}
      </p>
      <p>
        <strong>Pending EMIs:</strong> {emiSummary.stats.pendingCount}
      </p>
      <p>
        <strong>Total Pending Amount:</strong> ₹{emiSummary.stats.pendingAmount}
      </p>
    </Card>

    {/* ✅ Next Due EMI */}
    {emiSummary.nextEmi && (
      <Card className="mb-3 p-3">
        <h5>Next Due EMI</h5>
        <p>
          <strong>Installment #:</strong> {emiSummary.nextEmi.emiNumber}
        </p>
        <p>
          <strong>Due Date:</strong>{" "}
          {new Date(emiSummary.nextEmi.dueDate).toLocaleDateString()}
        </p>
        <p>
          <strong>Total Amount:</strong> ₹{emiSummary.nextEmi.total}
        </p>
        <p>
          <strong>Status:</strong>{" "}
          <Badge bg={emiSummary.nextEmi.status === "paid" ? "success" : "warning"}>
            {emiSummary.nextEmi.status}
          </Badge>
        </p>
        <p>
          <strong>Principal:</strong> ₹{emiSummary.nextEmi.principal}
        </p>
        <p>
          <strong>Interest:</strong> ₹{emiSummary.nextEmi.interest}
        </p>
      </Card>
    )}
  </>
)}

      {/* ✅ Disburse Loan Modal */}
      <Modal show={showDisburseModal} onHide={() => setShowDisburseModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Disburse Loan</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Loan Application ID</Form.Label>
              <Form.Control
                type="number"
                value={form.loan_application_id}
                onChange={(e) =>
                  setForm({ ...form, loan_application_id: e.target.value })
                }
              />
            </Form.Group>
          
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => {
              setShowDisburseModal(false);
              resetForm();
            }}
          >
            Cancel
          </Button>
          <Button
            variant="success"
            onClick={handleDisburse}
            disabled={submitting}
          >
            {submitting ? "Processing..." : "Disburse"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default LoanDisbursementApp;