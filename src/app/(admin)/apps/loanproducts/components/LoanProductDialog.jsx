import { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const LoanProductDialog = ({ show, onClose, onSubmit, product }) => {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    description: "",
    interest_rate: "",
    min_amount: "",
    max_amount: "",
    tenure_months: "",
  });

  useEffect(() => {
    if (product) {
      setFormData({
        id: product.id,
        name: product.name,
        description: product.description,
        interest_rate: product.interest_rate,
        min_amount: product.min_amount,
        max_amount: product.max_amount,
        tenure_months: product.tenure_months,
      });
    } else {
      setFormData({
        id: "",
        name: "",
        description: "",
        interest_rate: "",
        min_amount: "",
        max_amount: "",
        tenure_months: "",
      });
    }
  }, [product]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!formData.name || !formData.interest_rate) {
      alert("Please fill required fields!");
      return;
    }
    onSubmit(formData);
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{product ? "Edit Loan Product" : "Add Loan Product"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
            <Form.Group className="mb-2">
            <Form.Label>ID</Form.Label>
            <Form.Control
              type="text"
              name="id"
              value={formData.id}
              onChange={handleChange}
              placeholder="Loan product ID"
              />
            </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Loan product name"
            />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description"
            />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Interest Rate (%)</Form.Label>
            <Form.Control
              type="number"
              name="interest_rate"
              value={formData.interest_rate}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Min Amount</Form.Label>
            <Form.Control
              type="number"
              name="min_amount"
              value={formData.min_amount}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Max Amount</Form.Label>
            <Form.Control
              type="number"
              name="max_amount"
              value={formData.max_amount}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Tenure (Months)</Form.Label>
            <Form.Control
              type="number"
              name="tenure_months"
              value={formData.tenure_months}
              onChange={handleChange}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSave}>
          {product ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default LoanProductDialog;
