import { useState } from "react";
import { Table, Spinner, Alert, Button, Form, Modal } from "react-bootstrap";
import useCreditScoreData from "../components/userCreditScoreData";
import { createCreditScore, updateCreditScore, deleteCreditScore } from "@/helpers/creditScoreApi";

const CreditScoreApp = () => {
  const { creditScores, loading, error, fetchData } = useCreditScoreData();
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [form, setForm] = useState({ user_id: "", score: "", provider: "", checked_at: "" });
  const [processing, setProcessing] = useState(false);

  // ✅ Open modal (create/update)
  const openModal = (data = null) => {
    if (data) {
      setEditData(data);
      setForm({
        user_id: data.user_id,
        score: data.score,
        provider: data.provider,
        checked_at: data.checked_at,
      });
    } else {
      setEditData(null);
      setForm({ user_id: "", score: "", provider: "", checked_at: "" });
    }
    setShowModal(true);
  };

  // ✅ Save credit score
  const handleSave = async () => {
    try {
      setProcessing(true);
      if (editData) {
        await updateCreditScore(editData.id, form);
        alert("Credit Score updated!");
      } else {
        await createCreditScore(form);
        alert("Credit Score created!");
      }
      fetchData();
      setShowModal(false);
    } catch (err) {
      console.error(err);
      alert("Error saving credit score");
    } finally {
      setProcessing(false);
    }
  };

  // ✅ Delete credit score
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this record?")) return;
    try {
      setProcessing(true);
      await deleteCreditScore(id);
      alert("Credit Score deleted!");
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Error deleting credit score");
    } finally {
      setProcessing(false);
    }
  };

  // ✅ Filter list
  const filteredScores = creditScores.filter(
    (s) =>
      s.user_name?.toLowerCase().includes(search.toLowerCase()) ||
      String(s.user_id).includes(search)
  );

  if (loading) return <Spinner animation="border" />;
  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <>
      {/* Search & Add */}
      <div className="d-flex justify-content-between mb-3">
        <Form.Control
          type="text"
          placeholder="Search by Name or User ID"
          style={{ maxWidth: "300px" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button onClick={() => openModal()} variant="primary">
          + Add Credit Score
        </Button>
      </div>

      {/* Table */}
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>User Name</th>
            <th>Credit Score</th>
            <th>Provider</th>
            <th>Checked At</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredScores.length > 0 ? (
            filteredScores.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.user_id}</td>
                <td>{s.user_name}</td>
                <td>{s.score}</td>
                <td>{s.provider}</td>
                <td>{s.checked_at}</td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() => openModal(s)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    disabled={processing}
                    onClick={() => handleDelete(s.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                No Credit Scores Found
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* Modal for Create/Edit */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editData ? "Edit Credit Score" : "Add Credit Score"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-2">
            <Form.Label>User ID</Form.Label>
            <Form.Control
              type="number"
              value={form.user_id}
              onChange={(e) => setForm({ ...form, user_id: e.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Score</Form.Label>
            <Form.Control
              type="number"
              value={form.score}
              onChange={(e) => setForm({ ...form, score: e.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Provider</Form.Label>
            <Form.Control
              type="text"
              value={form.provider}
              onChange={(e) => setForm({ ...form, provider: e.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Checked At</Form.Label>
            <Form.Control
              type="datetime-local"
              value={form.checked_at}
              onChange={(e) => setForm({ ...form, checked_at: e.target.value })}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="success" disabled={processing} onClick={handleSave}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default CreditScoreApp;
