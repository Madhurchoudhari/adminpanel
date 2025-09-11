import {
  Table,
  Spinner,
  Alert,
  Image,
  Button,
  Modal,
  Form,
  InputGroup,
  FormControl,
} from "react-bootstrap";
import { useState } from "react";
import useKycData from "../UseKycData";
import { verifyKyc, rejectKyc } from "@/helpers/kycApi";

const KycApp = () => {
  const { kycList, loading, error } = useKycData();
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [remark, setRemark] = useState("");
  const [processing, setProcessing] = useState(false);
  const [search, setSearch] = useState("");

  // ✅ new state for document preview
  const [previewImg, setPreviewImg] = useState(null);

  const baseUrl = "https://api.sjamicrofoundation.com/uploads/";

  // ✅ Verify handler
  const handleVerify = async (userId) => {
    try {
      setProcessing(true);
      await verifyKyc(userId);
      alert("KYC Verified successfully!");
    } catch (err) {
      alert("Failed to verify KYC");
      console.error(err);
    } finally {
      setProcessing(false);
    }
  };

  // ✅ Open Reject Modal
  const openRejectModal = (userId) => {
    setSelectedUser(userId);
    setRemark("");
    setShowModal(true);
  };

  // ✅ Reject handler
  const handleReject = async () => {
    if (!remark.trim()) {
      alert("Please enter a rejection reason");
      return;
    }
    try {
      setProcessing(true);
      await rejectKyc(selectedUser, remark);
      alert("KYC Rejected successfully!");
      setShowModal(false);
    } catch (err) {
      alert("Failed to reject KYC");
      console.error(err);
    } finally {
      setProcessing(false);
    }
  };

  // ✅ Preview image handler
  const handlePreview = (img) => {
    setPreviewImg(img);
  };

  if (loading) return <Spinner animation="border" />;
  if (error) return <Alert variant="danger">{error}</Alert>;

  // ✅ filter list by search text (name or email)
  const filteredList = Array.isArray(kycList)
    ? kycList.filter(
        (kyc) =>
          kyc.full_name?.toLowerCase().includes(search.toLowerCase()) ||
          kyc.email?.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <>
      {/* ✅ Search Bar */}
      <InputGroup className="mb-3">
        <FormControl
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </InputGroup>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Aadhaar Number</th>
            <th>PAN Number</th>
            <th>Status</th>
            <th>Aadhaar Front</th>
            <th>Aadhaar Back</th>
            <th>PAN</th>
            <th>Selfie</th>
            <th>Voter ID</th>
            <th>Driving License</th>
            <th>Bank Statement</th>
            <th>KYC Verified At</th>
            <th>KYC Rejected Reason</th>
            <th>Created At</th>
            <th>Updated At</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredList.map((kyc) => {
            let aadhaarDoc = {};
            try {
              aadhaarDoc =
                typeof kyc.aadhaar_doc === "string"
                  ? JSON.parse(kyc.aadhaar_doc)
                  : kyc.aadhaar_doc || {};
            } catch (err) {
              console.error("Invalid Aadhaar doc JSON for ID:", kyc.id);
            }

            return (
              <tr key={kyc.id + "_" + kyc.email}>
                <td>{kyc.id}</td>
                <td>{kyc.user_id}</td>
                <td>{kyc.full_name || "null"}</td>
                <td>{kyc.email || "null"}</td>
                <td>{kyc.aadhaar_number || "null"}</td>
                <td>{kyc.pan_number || "null"}</td>
                <td>{kyc.kyc_status || "null"}</td>

                {/* Aadhaar Front */}
                <td>
                  {aadhaarDoc.front ? (
                    <Image
                      src={`${baseUrl}${aadhaarDoc.front}`}
                      alt="Aadhaar Front"
                      thumbnail
                      width={80}
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        handlePreview(`${baseUrl}${aadhaarDoc.front}`)
                      }
                    />
                  ) : (
                    "null"
                  )}
                </td>

                {/* Aadhaar Back */}
                <td>
                  {aadhaarDoc.back ? (
                    <Image
                      src={`${baseUrl}${aadhaarDoc.back}`}
                      alt="Aadhaar Back"
                      thumbnail
                      width={80}
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        handlePreview(`${baseUrl}${aadhaarDoc.back}`)
                      }
                    />
                  ) : (
                    "null"
                  )}
                </td>

                {/* PAN */}
                <td>
                  {kyc.pan_doc ? (
                    <Image
                      src={`${baseUrl}${kyc.pan_doc}`}
                      alt="PAN"
                      thumbnail
                      width={80}
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        handlePreview(`${baseUrl}${kyc.pan_doc}`)
                      }
                    />
                  ) : (
                    "null"
                  )}
                </td>

                {/* Selfie */}
                <td>
                  {kyc.selfie_doc ? (
                    <Image
                      src={`${baseUrl}${kyc.selfie_doc}`}
                      alt="Selfie"
                      thumbnail
                      width={80}
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        handlePreview(`${baseUrl}${kyc.selfie_doc}`)
                      }
                    />
                  ) : (
                    "null"
                  )}
                </td>

                {/* Voter ID */}
                <td>
                  {kyc.voter_id ? (
                    <Image
                      src={`${baseUrl}${kyc.voter_id}`}
                      alt="Voter ID"
                      thumbnail
                      width={80}
                      style={{ cursor: "pointer" }}
                      onClick={() => handlePreview(`${baseUrl}${kyc.voter_id}`)}
                    />
                  ) : (
                    "null"
                  )}
                </td>

                {/* Driving License */}
                <td>
                  {kyc.driving_license ? (
                    <Image
                      src={`${baseUrl}${kyc.driving_license}`}
                      alt="Driving License"
                      thumbnail
                      width={80}
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        handlePreview(`${baseUrl}${kyc.driving_license}`)
                      }
                    />
                  ) : (
                    "null"
                  )}
                </td>

                {/* Bank Statement */}
                <td>
                  {kyc.bank_statement ? (
                    <Image
                      src={`${baseUrl}${kyc.bank_statement}`}
                      alt="Bank Statement"
                      thumbnail
                      width={80}
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        handlePreview(`${baseUrl}${kyc.bank_statement}`)
                      }
                    />
                  ) : (
                    "null"
                  )}
                </td>

                <td>{kyc.kyc_verified_at || "null"}</td>
                <td>{kyc.kyc_rejected_reason || "null"}</td>
                <td>{kyc.created_at || "null"}</td>
                <td>{kyc.updated_at || "null"}</td>

                {/* ✅ Action buttons */}
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      variant="success"
                      size="sm"
                      disabled={processing}
                      onClick={() => handleVerify(kyc.user_id)}
                    >
                      Verify
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      disabled={processing}
                      onClick={() => openRejectModal(kyc.user_id)}
                    >
                      Reject
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>

      {/* ✅ Image Preview Modal */}
      <Modal
        show={!!previewImg}
        onHide={() => setPreviewImg(null)}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Document Preview</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          {previewImg && (
            <Image
              src={previewImg}
              alt="Preview"
              fluid
              style={{ maxHeight: "80vh", objectFit: "contain" }}
            />
          )}
        </Modal.Body>
      </Modal>

      {/* ✅ Reject Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Reject KYC</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Reason for rejection</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              placeholder="Enter rejection reason"
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" disabled={processing} onClick={handleReject}>
            Reject
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default KycApp;
