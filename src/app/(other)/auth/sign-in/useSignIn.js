import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import * as yup from 'yup';
import { useAuthContext } from '@/context/useAuthContext';
import { useNotificationContext } from '@/context/useNotificationContext';
import axios from 'axios'; // 👈 import axios directly

const useSignIn = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { saveSession } = useAuthContext();
  const [searchParams] = useSearchParams();
  const { showNotification } = useNotificationContext();

  // Validation schema
  const loginFormSchema = yup.object({
    email: yup.string().email('Please enter a valid email').required('Please enter your email'),
    password: yup.string().required('Please enter your password')
  });

  // React Hook Form
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(loginFormSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  // Redirect after login
  const redirectUser = () => {
    const redirectLink = searchParams.get('redirectTo');
    navigate(redirectLink || '/');
  };

  // Login function
  const login = handleSubmit(async (values) => {
    setLoading(true);
    console.log('Logging in with values:', values);

    // try {
    //   // 👇 Direct full URL (bypassing httpClient)
    //   const res = await axios.post(
    //     'https://admin-api.sjamicrofoundation.com/api/auth/login',
    //     values,
    //     {
    //       headers: { 'Content-Type': 'application/json' },
    //       withCredentials: true
    //     }
    //   );

    //   if (res.data?.token) {
    //     saveSession({
    //       ...(res.data ?? {}),
    //       token: res.data.token
    //     });
    //   }

    //   showNotification({
    //     message: 'Successfully logged in. Redirecting....',
    //     variant: 'success'
    //   });

    //   redirectUser();
    // } catch (e) {
    //   console.error("Login error:", e.response || e.message);

    //   const errorMsg =
    //     e.response?.data?.error ||
    //     `Login failed: ${e.response?.status || ''} ${e.response?.statusText || ''}` ||
    //     'Login failed. Please try again.';

    //   showNotification({
    //     message: errorMsg,
    //     variant: 'danger'
    //   });
    // } finally {
    //   setLoading(false);
    // }

    try {
      console.log("About to call API...");
      const res = await axios.post(
        'https://admin-api.sjamicrofoundation.com/api/auth/login',
        values,
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true
        }
      );
      console.log("API response:", res);


    } catch (e) {
      console.error("Axios error object:", e);
      console.error("Axios error message:", e.message);
      console.error("Axios error config:", e.config);
    }

  });

  return { loading, login, control };
};

export default useSignIn;
