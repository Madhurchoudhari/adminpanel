import { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const OtpDialog = ({ show, handleClose, email }) => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleVerify = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.post(
        "https://admin-api.sjamicrofoundation.com/api/auth/verify-otp",
        {
          email,
          otp,
        }
      );

      alert(response.data.message || "OTP Verified Successfully ✅");
      setLoading(false);
      handleClose();

      // ✅ OTP success → go to reset-password page with email in query
navigate("/auth/reset-password", { state: { email } });
    } catch (err) {
      console.error("OTP Verification Error:", err);
      setError(err.response?.data?.error || "Invalid OTP");
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Enter OTP</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>6 Digit OTP</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter OTP"
              value={otp}
              maxLength={6}
              onChange={(e) => setOtp(e.target.value)}
            />
          </Form.Group>
          {error && <p style={{ color: "red" }}>{error}</p>}
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleVerify} disabled={loading}>
          {loading ? "Verifying..." : "Verify OTP"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default OtpDialog;
