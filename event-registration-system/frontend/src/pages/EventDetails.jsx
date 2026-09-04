import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await api.get(`/events/${id}`);

        setEvent(response.data.event);
      } catch (error) {
        setMessage(error.response?.data?.message || "Failed to load event");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleRegister = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    navigate(`/events/${event._id}/register`);
  };

  if (loading) {
    return (
      <div style={pageStyle}>
        <p>Loading event...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div style={pageStyle}>
        <p>{message || "Event not found"}</p>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>{event.title}</h1>

        <p style={descriptionStyle}>{event.description}</p>

        <div style={infoContainerStyle}>
          <div style={infoItemStyle}>
            <strong>Date</strong>
            <span>{new Date(event.date).toLocaleString()}</span>
          </div>

          <div style={infoItemStyle}>
            <strong>Location</strong>
            <span>{event.location}</span>
          </div>

          <div style={infoItemStyle}>
            <strong>Available Seats</strong>
            <span>{event.availableSeats}</span>
          </div>

          <div style={infoItemStyle}>
            <strong>Organizer</strong>
            <span>{event.organizer?.name || "Unknown"}</span>
          </div>
        </div>

        {event.availableSeats > 0 ? (
          <button onClick={handleRegister} style={registerButtonStyle}>
            Register for Event
          </button>
        ) : (
          <button disabled style={disabledButtonStyle}>
            No Seats Available
          </button>
        )}

        <button onClick={() => navigate("/events")} style={backButtonStyle}>
          Back to Events
        </button>
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "calc(100vh - 58px)",
  background: "#f4f6fb",
  padding: "45px 20px",
  display: "flex",
  justifyContent: "center",
};

const cardStyle = {
  width: "100%",
  maxWidth: "750px",
  background: "#ffffff",
  padding: "40px",
  borderRadius: "16px",
  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
};

const titleStyle = {
  margin: "0 0 15px",
  color: "#171717",
  fontSize: "32px",
};

const descriptionStyle = {
  color: "#666",
  fontSize: "16px",
  lineHeight: "1.7",
  marginBottom: "30px",
};

const infoContainerStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "18px",
  marginBottom: "30px",
};

const infoItemStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "5px",
  color: "#333",
};

const registerButtonStyle = {
  width: "100%",
  height: "48px",
  border: "none",
  borderRadius: "8px",
  background: "#4f46e5",
  color: "white",
  fontSize: "15px",
  fontWeight: "600",
  cursor: "pointer",
};

const disabledButtonStyle = {
  width: "100%",
  height: "48px",
  border: "none",
  borderRadius: "8px",
  background: "#9ca3af",
  color: "white",
  fontSize: "15px",
  fontWeight: "600",
  cursor: "not-allowed",
};

const backButtonStyle = {
  width: "100%",
  height: "45px",
  marginTop: "12px",
  border: "1px solid #d4d4d4",
  borderRadius: "8px",
  background: "white",
  color: "#333",
  fontSize: "14px",
  fontWeight: "600",
  cursor: "pointer",
};

export default EventDetails;
