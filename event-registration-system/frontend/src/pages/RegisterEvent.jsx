import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function RegisterEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    try {
      setLoading(true);

      const response = await api.post("/registrations", {
        eventId: id,
      });

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/my-registrations");
      }, 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 58px)",
        background: "#f4f6fb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "white",
          padding: "40px",
          borderRadius: "16px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        }}
      >
        <h2>Register for Event</h2>

        <p style={{ color: "#666", marginBottom: "30px" }}>
          Are you sure you want to register for this event?
        </p>

        <button
          onClick={handleRegister}
          disabled={loading}
          style={{
            width: "100%",
            height: "48px",
            border: "none",
            borderRadius: "8px",
            background: "#4f46e5",
            color: "white",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          {loading ? "Registering..." : "Confirm Registration"}
        </button>

        {message && <p style={{ marginTop: "20px" }}>{message}</p>}

        <button
          onClick={() => navigate(`/events/${id}`)}
          style={{
            marginTop: "15px",
            border: "none",
            background: "transparent",
            color: "#4f46e5",
            cursor: "pointer",
          }}
        >
          ← Back to Event
        </button>
      </div>
    </div>
  );
}

export default RegisterEvent;
