import { useEffect, useState } from "react";
import { useNotificationContext } from "@/context/useNotificationContext";

import {
  getAllNotifications,
  getNotificationById,
  markNotificationAsRead,
  deleteNotification,
  createNotification,
} from "@/helpers/notificationApi";
import {
  Card,
  Button,
  Badge,
  Spinner,
  Form,
  InputGroup,
  Modal,
} from "react-bootstrap";

const NotificationsApp = () => {
  const { notifications, setNotifications } = useNotificationContext();
  const [loading, setLoading] = useState(false);
  const [searchId, setSearchId] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newNotification, setNewNotification] = useState({
    user_id: "",
    message: "",
    type: "",
  });

  const fetchNotifications = async () => {
    setLoading(true);
    const data = await getAllNotifications();
    setNotifications(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkRead = async (id) => {
    await markNotificationAsRead(id);
    fetchNotifications();
  };

  const handleDelete = async (id) => {
    await deleteNotification(id);
    fetchNotifications();
  };

  const handleSearch = async () => {
    if (!searchId) {
      fetchNotifications();
      return;
    }
    const data = await getNotificationById(searchId);
    setNotifications(data ? [data] : []);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newNotification.user_id || !newNotification.message || !newNotification.type) {
      alert("Please fill all fields!");
      return;
    }
    await createNotification(newNotification);
    setNewNotification({ user_id: "", message: "", type: "" });
    setShowModal(false); // close modal
    fetchNotifications();
  };

  if (loading) {
    return (
      <div className="text-center p-4">
        <Spinner animation="border" variant="primary" />
        <p>Loading notifications...</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-4">🔔 Notifications</h3>

      {/* 🔍 Search Section */}
      <InputGroup className="mb-3">
        <Form.Control
          type="number"
          placeholder="Search by Notification ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
        <Button variant="primary" onClick={handleSearch}>
          Search
        </Button>
        <Button variant="secondary" onClick={fetchNotifications}>
          Reset
        </Button>
      </InputGroup>

      {/* ➕ Create Notification Button */}
      <div className="mb-3 text-end">
        <Button variant="success" onClick={() => setShowModal(true)}>
          + Create Notification
        </Button>
      </div>

      {/* 📋 Notifications List */}
      {notifications.length === 0 ? (
        <p className="text-muted">No notifications found.</p>
      ) : (
        notifications.map((n) => (
          <Card key={n.id} className="mb-3 shadow-sm border-0">
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <h5 className="mb-1">{n.message}</h5>
                <small className="text-muted">
                  ID: {n.id} | User: {n.user_id} | Type:{" "}
                  <Badge bg="info">{n.type}</Badge> |{" "}
                  {n.read_status ? (
                    <Badge bg="success">Read</Badge>
                  ) : (
                    <Badge bg="warning" text="dark">
                      Unread
                    </Badge>
                  )}
                </small>
              </div>
              <div className="d-flex gap-2">
                {!n.read_status && (
                  <Button
                    size="sm"
                    variant="outline-success"
                    onClick={() => handleMarkRead(n.id)}
                  >
                    Mark as Read
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline-danger"
                  onClick={() => handleDelete(n.id)}
                >
                  Delete
                </Button>
              </div>
            </Card.Body>
          </Card>
        ))
      )}

      {/* 🆕 Create Notification Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Create Notification</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleCreate}>
          <Modal.Body>
            <Form.Group className="mb-2">
              <Form.Label>User ID</Form.Label>
              <Form.Control
                type="number"
                value={newNotification.user_id}
                onChange={(e) =>
                  setNewNotification({ ...newNotification, user_id: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Message</Form.Label>
              <Form.Control
                type="text"
                value={newNotification.message}
                onChange={(e) =>
                  setNewNotification({ ...newNotification, message: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Type</Form.Label>
              <Form.Control
                type="text"
                value={newNotification.type}
                onChange={(e) =>
                  setNewNotification({ ...newNotification, type: e.target.value })
                }
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="success">
              Create
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default NotificationsApp;
