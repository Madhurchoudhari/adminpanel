import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import * as yup from "yup";
import { useAuthContext } from "@/context/useAuthContext";
import { useNotificationContext } from "@/context/useNotificationContext";
import axios from "axios";

// ✅ Global config for axios
axios.defaults.withCredentials = true;

// ✅ Validation Schema
const loginFormSchema = yup.object({
  email: yup
    .string()
    .email("Please enter a valid email")
    .required("Please enter your email"),
  password: yup.string().required("Please enter your password"),
});

const useSignIn = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { saveSession } = useAuthContext();
  const [searchParams] = useSearchParams();
  const { showNotification } = useNotificationContext();

  // ✅ React Hook Form
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(loginFormSchema),
    defaultValues: { email: "", password: "" },
  });

  // ✅ Redirect After Login
  const redirectUser = () => {
    const redirectLink = searchParams.get("redirectTo");
    navigate(redirectLink || "/", { replace: true });
  };

  // ✅ Login Function
  const login = handleSubmit(async (values) => {
    setLoading(true);
    console.log("Logging in with values:", values);

    try {
      // 👇 API Call
      const res = await axios.post(
        "https://admin-api.sjamicrofoundation.com/api/auth/login",
        values,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      console.log("Login response:", res.data);

      // ✅ Save user (token optional, since cookie is set)
      if (res.data?.user) {
        saveSession({
          user: res.data.user,
          token: res.data.token || null, // cookies handle session
        });

        if (res.data.token) {
          localStorage.setItem("authToken", res.data.token);
        }
      }

      showNotification({
        message: "Successfully logged in. Redirecting....",
        variant: "success",
      });

      redirectUser();
    } catch (e) {
      console.error("Login error:", e.response || e.message);

      const errorMsg =
        e.response?.data?.error ||
        `Login failed: ${e.response?.status || ""} ${e.response?.statusText || ""}` ||
        "Login failed. Please try again.";

      showNotification({
        message: errorMsg,
        variant: "danger",
      });
    } finally {
      setLoading(false);
    }
  });

  return { loading, login, control };
};

export default useSignIn;
