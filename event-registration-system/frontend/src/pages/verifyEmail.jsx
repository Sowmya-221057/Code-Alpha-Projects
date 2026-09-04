import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function VerifyEmail() {
  const { token } = useParams();

  const [message, setMessage] = useState("Verifying your email...");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const response = await api.get(`/auth/verify-email/${token}`);

        setMessage(response.data.message);
        setSuccess(true);
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Email verification failed",
        );
      }
    };

    verifyEmail();
  }, [token]);

  return (
    <div
      style={{
        minHeight: "calc(100vh - 58px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f6fb",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "500px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        }}
      >
        <h1 style={{ color: "#4f46e5", marginBottom: "20px" }}>
          {success ? "Email Verified!" : "Email Verification"}
        </h1>

        <p style={{ color: "#555", marginBottom: "25px" }}>{message}</p>

        {success && (
          <Link
            to="/login"
            style={{
              display: "inline-block",
              padding: "12px 25px",
              background: "#4f46e5",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px",
              fontWeight: "600",
            }}
          >
            Go to Login
          </Link>
        )}
      </div>
    </div>
  );
}

export default VerifyEmail;
