import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import TextFormInput from "@/components/form/TextFormInput";
import { Button, Card, Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ Validation schema
  const resetPasswordSchema = yup.object({
    email: yup
      .string()
      .email("Please enter a valid email")
      .required("Email is required"),
    newPassword: yup
      .string()
      .min(6, "Password must be at least 6 characters")
      .required("New password is required"),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
  });

  // ✅ Handle form submit
  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const response = await axios.post(
        "https://admin-api.sjamicrofoundation.com/api/auth/reset-password",
        {
          email: data.email,
          newPassword: data.newPassword,
        }
      );

      alert(response.data.message || "Password reset successful ");

      // Redirect to login screen
      navigate("/auth/sign-in");
    } catch (error) {
      console.error("Password reset error:", error);
      alert(error.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <Row className="w-100">
        <Col xs={11} sm={8} md={6} lg={4} className="mx-auto">
          <Card className="shadow-lg border-0 rounded-4 p-4">
            <Card.Body>
              <h3 className="text-center mb-3 fw-bold text-primary">
                 Reset Password
              </h3>
              <p className="text-muted text-center mb-4" style={{ fontSize: "14px" }}>
                Enter your registered email and new password to reset your account.
              </p>

              <form onSubmit={handleSubmit(onSubmit)}>
                <TextFormInput
                  control={control}
                  name="email"
                  containerClassName="mb-3"
                  label="Email"
                  id="email-id"
                  placeholder="Enter your email"
                />
                {errors.email && (
                  <p style={{ color: "red", fontSize: "13px" }}>
                    {errors.email.message}
                  </p>
                )}

                <TextFormInput
                  control={control}
                  name="newPassword"
                  type="password"
                  containerClassName="mb-3"
                  label="New Password"
                  id="new-password"
                  placeholder="Enter new password"
                />
                {errors.newPassword && (
                  <p style={{ color: "red", fontSize: "13px" }}>
                    {errors.newPassword.message}
                  </p>
                )}

                <div className="d-grid mt-3">
                  <Button
                    variant="primary"
                    type="submit"
                    disabled={loading}
                    className="rounded-pill py-2 fw-semibold"
                  >
                    {loading ? "Resetting..." : "Reset Password"}
                  </Button>
                </div>
              </form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ResetPassword;
