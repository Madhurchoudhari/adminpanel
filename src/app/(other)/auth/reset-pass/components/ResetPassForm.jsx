import { useState } from "react";
import TextFormInput from "@/components/form/TextFormInput";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "react-bootstrap";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import axios from "axios";
import OtpDialog from "./OtpDialog"; // custom OTP dialog

const ResetPassForm = () => {
  const [showOtpDialog, setShowOtpDialog] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  const resetPasswordSchema = yup.object({
    email: yup
      .string()
      .email("Please enter a valid email")
      .required("Please enter your email"),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        "https://admin-api.sjamicrofoundation.com/api/auth/request-password-reset",
        { email: data.email }
      );

      alert(response.data.message); // "OTP sent to email"
      setUserEmail(data.email); // store email for OTP verification
      setShowOtpDialog(true); // open OTP dialog
    } catch (error) {
      console.error("Reset request error:", error);
      alert(error.response?.data?.error || "Something went wrong");
    }
  };

  // After OTP verified successfully → redirect to reset-password page
  const handleOtpSuccess = () => {
    window.location.href = "/reset-password"; // or navigate("/reset-password") if using react-router
  };

  return (
    <>
      <form className="authentication-form" onSubmit={handleSubmit(onSubmit)}>
        <TextFormInput
          control={control}
          name="email"
          containerClassName="mb-3"
          label="Email"
          id="email-id"
          placeholder="Enter your email"
        />
        {errors.email && (
          <p style={{ color: "red", fontSize: "14px" }}>
            {errors.email.message}
          </p>
        )}

        <div className="mb-1 text-center d-grid">
          <Button variant="primary" type="submit">
            Reset Password
          </Button>
        </div>
      </form>

      {/* OTP Dialog */}
      <OtpDialog
        show={showOtpDialog}
        handleClose={() => setShowOtpDialog(false)}
        email={userEmail}
        onSuccess={handleOtpSuccess}
      />
    </>
  );
};

export default ResetPassForm;
