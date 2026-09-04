import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function EventRegistrations() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const { user } = useAuth();

  const [registrations, setRegistrations] = useState([]);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!user || user.role !== "organizer") {
      navigate("/");
      return;
    }

    const fetchRegistrations = async () => {
      try {
        // Get registrations for this event
        const response = await api.get(`/registrations/event/${eventId}`);

        setRegistrations(response.data.registrations);

        // Get event details
        const eventResponse = await api.get(`/events/${eventId}`);

        setEvent(eventResponse.data.event);
      } catch (error) {
        if (error.response?.status === 401) {
          navigate("/login");
          return;
        }

        setMessage(
          error.response?.data?.message || "Failed to load registrations",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRegistrations();
  }, [eventId, user, navigate]);

  if (!user || user.role !== "organizer") {
    return null;
  }

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <button onClick={() => navigate("/organizer")} style={backButtonStyle}>
          ← Back to Dashboard
        </button>

        {loading ? (
          <p>Loading registrations...</p>
        ) : (
          <>
            <div style={headerStyle}>
              <h1 style={titleStyle}>Event Registrations</h1>

              {event && <p style={eventNameStyle}>{event.title}</p>}
            </div>

            {message && <p style={messageStyle}>{message}</p>}

            <div style={summaryStyle}>
              <div>
                <strong>Total Registrations</strong>
                <span>{registrations.length}</span>
              </div>

              {event && (
                <div>
                  <strong>Available Seats</strong>
                  <span>{event.availableSeats}</span>
                </div>
              )}
            </div>

            {registrations.length === 0 ? (
              <div style={emptyStyle}>
                <h2>No Registrations Yet</h2>

                <p>Nobody has registered for this event yet.</p>
              </div>
            ) : (
              <div style={tableContainerStyle}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={thStyle}>#</th>
                      <th style={thStyle}>Name</th>
                      <th style={thStyle}>Email</th>
                      <th style={thStyle}>Registration Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {registrations.map((registration, index) => (
                      <tr key={registration._id}>
                        <td style={tdStyle}>{index + 1}</td>

                        <td style={tdStyle}>{registration.user?.name}</td>

                        <td style={tdStyle}>{registration.user?.email}</td>

                        <td style={tdStyle}>
                          {new Date(registration.registeredAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "calc(100vh - 58px)",
  background: "#f4f6fb",
  padding: "40px 20px",
};

const containerStyle = {
  maxWidth: "1000px",
  margin: "0 auto",
};

const backButtonStyle = {
  border: "none",
  background: "transparent",
  color: "#4f46e5",
  fontSize: "15px",
  fontWeight: "600",
  cursor: "pointer",
  marginBottom: "25px",
};

const headerStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "14px",
  marginBottom: "20px",
  boxShadow: "0 5px 20px rgba(0, 0, 0, 0.06)",
};

const titleStyle = {
  margin: "0 0 8px",
  color: "#171717",
  fontSize: "30px",
};

const eventNameStyle = {
  margin: 0,
  color: "#666",
  fontSize: "17px",
};

const summaryStyle = {
  display: "flex",
  gap: "20px",
  marginBottom: "25px",
};

const messageStyle = {
  color: "#dc2626",
  marginBottom: "20px",
};

const emptyStyle = {
  background: "white",
  padding: "50px",
  borderRadius: "14px",
  textAlign: "center",
  boxShadow: "0 5px 20px rgba(0, 0, 0, 0.06)",
};

const tableContainerStyle = {
  background: "white",
  borderRadius: "14px",
  overflow: "hidden",
  boxShadow: "0 5px 20px rgba(0, 0, 0, 0.06)",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
};

const thStyle = {
  textAlign: "left",
  padding: "16px",
  background: "#f3f4f6",
  color: "#374151",
  fontSize: "14px",
};

const tdStyle = {
  padding: "16px",
  borderTop: "1px solid #e5e7eb",
  color: "#4b5563",
};

export default EventRegistrations;
