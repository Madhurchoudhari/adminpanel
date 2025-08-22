import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Logout = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState("Logging out...");
  const [error, setError] = useState(null);

  useEffect(() => {
    const doLogout = async () => {
      try {
        setStatus("Contacting server...");
        
        // Get auth token from localStorage for potential fallback
        const authToken = localStorage.getItem("authToken");
        console.log("Auth token from storage:", authToken ? "Exists" : "Not found");
        
        // Check what cookies we have
        console.log("Current cookies:", document.cookie);
        
        // Attempt to call the logout API
        await axios.post(
          "https://admin-api.sjamicrofoundation.com/api/auth/logout",
          {},
          { 
            withCredentials: true,
            timeout: 10000,
          }
        );

        setStatus("Cleaning up...");
        // Clear client-side storage
        clearClientData();
        
        setStatus("Success! Redirecting to login...");
        setTimeout(() => {
          navigate("/auth/sign-in", { replace: true });
        }, 1500);
        
      } catch (error) {
        console.error("Logout Error:", error);
        
        if (error.response?.status === 401) {
          // Server says no token in cookies, but we'll still clear local data
          clearClientData();
          
          
          setStatus("Redirecting to login...");
        } else if (error.code === 'ECONNABORTED') {
          setError("Request timeout. Local data cleared.");
          clearClientData();
        } else if (!error.response) {
          setError("Network error. Local data cleared.");
          clearClientData();
        } else {
          setError(error.response?.data?.error || "Logout failed. Local data cleared.");
          clearClientData();
        }
        
        // Redirect after a delay to show the message
        setTimeout(() => {
          navigate("/auth/sign-in", { replace: true });
        }, 3000);
      }
    };

    const clearClientData = () => {
      // Clear all client-side storage
      localStorage.removeItem("authToken");
      localStorage.removeItem("userData");
      sessionStorage.clear();
      
      // Try to clear cookies manually for all possible paths
      const cookies = document.cookie.split(";");
      const domain = window.location.hostname;
      
      cookies.forEach(cookie => {
        const eqPos = cookie.indexOf("=");
        const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();
        
        // Clear cookie with various settings to ensure it's removed
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; domain=${domain}; path=/`;
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; domain=.${domain}; path=/`;
      });
      
      console.log("All client data cleared");
    };

    doLogout();
  }, [navigate]);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.spinner}></div>
        <h2 style={styles.title}>{status}</h2>
        {error && (
          <div style={styles.error}>
            <p>{error}</p>
          </div>
        )}
       
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  card: {
    background: 'white',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
    textAlign: 'center',
    maxWidth: '500px',
    width: '100%'
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '5px solid #f3f3f3',
    borderTop: '5px solid #3498db',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    margin: '0 auto 1.5rem'
  },
  title: {
    color: '#2c3e50',
    marginBottom: '1.5rem',
    fontSize: '1.5rem'
  },
  error: {
    backgroundColor: '#ffebee',
    color: '#c62828',
    padding: '12px',
    borderRadius: '8px',
    margin: '1rem 0',
    borderLeft: '4px solid #c62828',
    textAlign: 'left'
  },
  tips: {
    margin: '1.5rem 0',
    padding: '1rem',
    backgroundColor: '#e3f2fd',
    borderRadius: '8px',
    textAlign: 'left'
  },
  tipList: {
    paddingLeft: '1.5rem',
    margin: '0.5rem 0 0 0',
    textAlign: 'left'
  },
  button: {
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '1rem',
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
    ':hover': {
      backgroundColor: '#5a6fd5'
    }
  }
};

// Add the animation
const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  button:hover {
    background-color: #5a6fd5;
  }
`;
document.head.appendChild(styleEl);

export default Logout;