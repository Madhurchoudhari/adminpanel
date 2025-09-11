"use client";
import { useState } from "react";
import { useSliderImages } from "@/context/useSliderImagesContext";
import { Table, Button, Form, Row, Col, Spinner, Image, Card, Modal } from "react-bootstrap";

const SliderImagesApp = () => {
  const { images, loading, addImage, deleteImage, updateImage } = useSliderImages();
  const [file, setFile] = useState(null);
  const [position, setPosition] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [previewImage, setPreviewImage] = useState(null); // For modal preview

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file && !position) return alert("Please select an image and enter a position");

    const formData = new FormData();
    if (file) formData.append("image", file);
    formData.append("position", position);

    try {
      if (editingId) {
        await updateImage(editingId, formData);
        setEditingId(null);
      } else {
        await addImage(formData);
      }
      setFile(null);
      setPosition("");
    } catch (err) {
      console.error("Error uploading image:", err);
    }
  };

  const handleEdit = (img) => {
    setEditingId(img.id);
    setPosition(img.position);
  };

  return (
    <Card className="p-4 shadow-sm rounded">
      <h3 className="mb-4">Manage Slider Images</h3>

      {/* Upload/Update Form */}
      <Form onSubmit={handleUpload} className="mb-4">
        <Row className="g-3 align-items-center">
          <Col md={4}>
            <Form.Control
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              accept="image/*"
            />
          </Col>
          <Col md={3}>
            <Form.Control
              type="number"
              placeholder="Enter position"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
            />
          </Col>
          <Col md={3}>
            <Button type="submit" variant={editingId ? "warning" : "primary"} className="w-100">
              {editingId ? "Update Image" : "Upload Image"}
            </Button>
          </Col>
        </Row>
      </Form>

      {/* Loading State */}
      {loading ? (
        <div className="text-center py-4">
          <Spinner animation="border" variant="primary" />
          <p className="mt-2">Loading images...</p>
        </div>
      ) : (
        <Table bordered hover responsive className="align-middle text-center">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Preview</th>
              <th>Position</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {images.length > 0 ? (
              images.map((img) => (
                <tr key={img.id}>
                  <td>{img.id}</td>
                  <td>
                    <Image
                      src={img.image_url}
                      alt="slider"
                      thumbnail
                      style={{ maxWidth: "120px", borderRadius: "8px", cursor: "pointer" }}
                      onClick={() => setPreviewImage(img.image_url)} // Open modal on click
                      onError={(e) => (e.target.src = "/fallback.png")}
                    />
                  </td>
                  <td>{img.position}</td>
                  <td>
                    <span className={`badge ${img.is_active ? "bg-success" : "bg-secondary"}`}>
                      {img.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <Button variant="warning" size="sm" className="me-2" onClick={() => handleEdit(img)}>
                      Edit
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => deleteImage(img.id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-muted">
                  No images uploaded yet
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}

      {/* Modal for larger image preview */}
      <Modal show={!!previewImage} onHide={() => setPreviewImage(null)} centered size="lg">
        <Modal.Body className="text-center">
          {previewImage && (
            <Image src={previewImage} alt="Preview" fluid style={{ maxHeight: "80vh" }} />
          )}
        </Modal.Body>
      </Modal>
    </Card>
  );
};

export default SliderImagesApp;
