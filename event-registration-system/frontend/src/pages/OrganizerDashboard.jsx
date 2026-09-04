import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function OrganizerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!user || user.role !== "organizer") {
      navigate("/");
      return;
    }

    const fetchEvents = async () => {
      try {
        const response = await api.get("/events");

        const myEvents = response.data.events.filter(
          (event) => event.organizer?._id === user.id,
        );

        setEvents(myEvents);
      } catch (error) {
        if (error.response?.status === 401) {
          navigate("/login");
          return;
        }

        setMessage(error.response?.data?.message || "Failed to load events");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [user, navigate]);

  const handleCreateEvent = () => {
    navigate("/organizer/events/create");
  };

  const handleViewRegistrations = (eventId) => {
    navigate(`/organizer/events/${eventId}/registrations`);
  };

  if (!user || user.role !== "organizer") {
    return null;
  }
  const handleDeleteEvent = async (eventId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?",
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/events/${eventId}`);

      setEvents((prevEvents) =>
        prevEvents.filter((event) => event._id !== eventId),
      );

      setMessage("Event deleted successfully");
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete event");
    }
  };
  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <div style={headerStyle}>
          <div>
            <h1 style={titleStyle}>Organizer Dashboard</h1>

            <p style={subtitleStyle}>
              Welcome, {user.name}. Manage your events and registrations here.
            </p>
          </div>

          <button onClick={handleCreateEvent} style={createButtonStyle}>
            + Create Event
          </button>
        </div>

        {message && <p style={messageStyle}>{message}</p>}

        {loading ? (
          <p>Loading your events...</p>
        ) : events.length === 0 ? (
          <div style={emptyStyle}>
            <h2>No Events Yet</h2>

            <p>You havent created any events yet.</p>

            <button onClick={handleCreateEvent} style={createButtonStyle}>
              Create Your First Event
            </button>
          </div>
        ) : (
          <div style={gridStyle}>
            {events.map((event) => (
              <div key={event._id} style={cardStyle}>
                <h2 style={eventTitleStyle}>{event.title}</h2>

                <p style={descriptionStyle}>{event.description}</p>

                <div style={infoStyle}>
                  <strong>Date:</strong> {new Date(event.date).toLocaleString()}
                </div>

                <div style={infoStyle}>
                  <strong>Location:</strong> {event.location}
                </div>

                <div style={infoStyle}>
                  <strong>Available Seats:</strong> {event.availableSeats}
                </div>

                <button
                  onClick={() => handleViewRegistrations(event._id)}
                  style={secondaryButtonStyle}
                >
                  View Registrations
                </button>
                <button
                  onClick={() =>
                    navigate(`/organizer/events/${event._id}/edit`)
                  }
                  style={secondaryButtonStyle}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteEvent(event._id)}
                  style={deleteButtonStyle}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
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
  maxWidth: "1100px",
  margin: "0 auto",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "35px",
};

const titleStyle = {
  margin: "0 0 8px",
  color: "#171717",
  fontSize: "32px",
};

const subtitleStyle = {
  margin: 0,
  color: "#737373",
};

const createButtonStyle = {
  padding: "11px 20px",
  border: "none",
  borderRadius: "8px",
  background: "#4f46e5",
  color: "white",
  fontSize: "14px",
  fontWeight: "600",
  cursor: "pointer",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
  gap: "22px",
};

const cardStyle = {
  background: "white",
  borderRadius: "14px",
  padding: "25px",
  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.07)",
};

const eventTitleStyle = {
  margin: "0 0 12px",
  color: "#171717",
  fontSize: "21px",
};

const descriptionStyle = {
  color: "#737373",
  lineHeight: "1.6",
};

const infoStyle = {
  marginTop: "12px",
  color: "#444",
  fontSize: "14px",
};

const secondaryButtonStyle = {
  width: "100%",
  marginTop: "20px",
  padding: "10px",
  border: "1px solid #4f46e5",
  borderRadius: "8px",
  background: "white",
  color: "#4f46e5",
  fontWeight: "600",
  cursor: "pointer",
};

const emptyStyle = {
  background: "white",
  padding: "50px",
  textAlign: "center",
  borderRadius: "14px",
};

const messageStyle = {
  color: "#333",
  marginBottom: "20px",
};
const deleteButtonStyle = {
  padding: "10px 16px",
  marginTop: "10px",
  marginLeft: "10px",
  border: "none",
  borderRadius: "6px",
  background: "#dc2626",
  color: "white",
  fontWeight: "600",
  cursor: "pointer",
};
export default OrganizerDashboard;
