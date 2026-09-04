import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function CreateEvent() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    availableSeats: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user || user.role !== "organizer") {
    return null;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const response = await api.post("/events", {
        ...formData,
        availableSeats: Number(formData.availableSeats),
      });

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/organizer");
      }, 1000);
    } catch (error) {
      if (error.response?.status === 401) {
        navigate("/login");
        return;
      }

      setMessage(error.response?.data?.message || "Failed to create event");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>Create Event</h1>

        <p style={subtitleStyle}>Create a new event for your attendees.</p>

        <form onSubmit={handleSubmit}>
          <label style={labelStyle}>Event Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter event title"
            style={inputStyle}
            required
          />

          <label style={labelStyle}>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter event description"
            style={textareaStyle}
            required
          />

          <label style={labelStyle}>Date & Time</label>
          <input
            type="datetime-local"
            name="date"
            value={formData.date}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <label style={labelStyle}>Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Enter event location"
            style={inputStyle}
            required
          />

          <label style={labelStyle}>Available Seats</label>
          <input
            type="number"
            name="availableSeats"
            value={formData.availableSeats}
            onChange={handleChange}
            placeholder="Enter number of seats"
            min="1"
            style={inputStyle}
            required
          />

          {message && <p style={messageStyle}>{message}</p>}

          <button type="submit" disabled={loading} style={buttonStyle}>
            {loading ? "Creating..." : "Create Event"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/organizer")}
            style={cancelButtonStyle}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "calc(100vh - 58px)",
  background: "#f4f6fb",
  padding: "40px 20px",
};

const cardStyle = {
  maxWidth: "650px",
  margin: "0 auto",
  background: "white",
  padding: "40px",
  borderRadius: "16px",
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
};

const titleStyle = {
  margin: "0 0 8px",
  fontSize: "30px",
  color: "#171717",
};

const subtitleStyle = {
  marginBottom: "30px",
  color: "#666",
};

const labelStyle = {
  display: "block",
  marginBottom: "7px",
  marginTop: "18px",
  fontWeight: "600",
  color: "#374151",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  fontSize: "14px",
};

const textareaStyle = {
  ...inputStyle,
  minHeight: "120px",
  resize: "vertical",
};

const messageStyle = {
  color: "#4f46e5",
  fontWeight: "600",
};

const buttonStyle = {
  width: "100%",
  padding: "13px",
  marginTop: "25px",
  border: "none",
  borderRadius: "8px",
  background: "#4f46e5",
  color: "white",
  fontWeight: "600",
  cursor: "pointer",
};

const cancelButtonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  background: "white",
  color: "#374151",
  fontWeight: "600",
  cursor: "pointer",
};

export default CreateEvent;
