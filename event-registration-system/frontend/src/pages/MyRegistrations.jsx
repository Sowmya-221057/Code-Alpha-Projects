import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function MyRegistrations() {
  const navigate = useNavigate();

  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchRegistrations = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
        navigate("/login");
        return;
      }

      try {
        const response = await api.get("/registrations/my");

        setRegistrations(response.data.registrations);
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Failed to load registrations",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRegistrations();
  }, [navigate]);

  if (loading) {
    return <p>Loading registrations...</p>;
  }
  const handleCancel = async (registrationId) => {
    try {
      const response = await api.delete(`/registrations/${registrationId}`);

      setMessage(response.data.message);

      setRegistrations((previousRegistrations) =>
        previousRegistrations.filter(
          (registration) => registration._id !== registrationId,
        ),
      );
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to cancel registration",
      );
    }
  };
  return (
    <div
      style={{
        minHeight: "calc(100vh - 58px)",
        background: "#f4f6fb",
        padding: "50px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <h1>My Registrations</h1>

        <p style={{ color: "#666", marginBottom: "30px" }}>
          View the events you have registered for.
        </p>

        {message && <p style={{ color: "red" }}>{message}</p>}

        {registrations.length === 0 ? (
          <div
            style={{
              background: "white",
              padding: "40px",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            <h3>No registrations yet</h3>
            <p style={{ color: "#666" }}>
              You have not registered for any events.
            </p>
          </div>
        ) : (
          <div>
            {registrations.map((registration) => (
              <div
                key={registration._id}
                style={{
                  background: "white",
                  padding: "25px",
                  marginBottom: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                }}
              >
                <h2>{registration.event.title}</h2>

                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(registration.event.date).toLocaleDateString()}
                </p>

                <p>
                  <strong>Location:</strong> {registration.event.location}
                </p>

                <p>
                  <strong>Registered On:</strong>{" "}
                  {new Date(registration.registeredAt).toLocaleDateString()}
                </p>
                <button
                  onClick={() => handleCancel(registration._id)}
                  style={{
                    marginTop: "15px",
                    padding: "10px 18px",
                    border: "none",
                    borderRadius: "8px",
                    background: "#dc2626",
                    color: "white",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  Cancel Registration
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyRegistrations;
