import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    availableSeats: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!user || user.role !== "organizer") {
      navigate("/");
      return;
    }

    const fetchEvent = async () => {
      try {
        const response = await api.get(`/events/${id}`);
        const event = response.data.event;

        if (event.organizer?._id !== user.id) {
          setMessage("You can edit only your own events.");
          setLoading(false);
          return;
        }

        setFormData({
          title: event.title,
          description: event.description,
          date: new Date(event.date).toISOString().slice(0, 16),
          location: event.location,
          availableSeats: event.availableSeats,
        });
      } catch (error) {
        setMessage(error.response?.data?.message || "Failed to load event");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id, user, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");

      const response = await api.put(`/events/${id}`, {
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

      setMessage(error.response?.data?.message || "Failed to update event");
    } finally {
      setSaving(false);
    }
  };

  if (!user || user.role !== "organizer") {
    return null;
  }

  if (loading) {
    return (
      <div style={pageStyle}>
        <div style={cardStyle}>
          <p>Loading event...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>Edit Event</h1>

        <p style={subtitleStyle}>Update your event details.</p>

        {message && <p style={messageStyle}>{message}</p>}

        <form onSubmit={handleSubmit}>
          <label style={labelStyle}>Event Title</label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <label style={labelStyle}>Description</label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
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
            style={inputStyle}
            required
          />

          <label style={labelStyle}>Available Seats</label>

          <input
            type="number"
            name="availableSeats"
            value={formData.availableSeats}
            onChange={handleChange}
            min="1"
            style={inputStyle}
            required
          />

          <button type="submit" disabled={saving} style={buttonStyle}>
            {saving ? "Updating..." : "Update Event"}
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
  color: "#666",
  marginBottom: "25px",
};

const labelStyle = {
  display: "block",
  marginTop: "18px",
  marginBottom: "7px",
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

export default EditEvent;
