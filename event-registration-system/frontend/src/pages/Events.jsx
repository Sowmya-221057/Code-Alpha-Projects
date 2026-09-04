import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./Events.css";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get("/events");

        setEvents(response.data.events);
      } catch (error) {
        setMessage(error.response?.data?.message || "Failed to load events");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return <p>Loading events...</p>;
  }

  return (
    <div className="events-page">
      <div className="events-header">
        <div>
          <h1>Upcoming Events</h1>
          <p>Discover events and register for your next experience.</p>
        </div>
      </div>

      {message && <p className="events-message">{message}</p>}

      {events.length === 0 ? (
        <div className="no-events">
          <h3>No events available</h3>
          <p>Check back later for upcoming events.</p>
        </div>
      ) : (
        <div className="events-grid">
          {events.map((event) => (
            <div className="event-card" key={event._id}>
              <div className="event-card-content">
                <h2>{event.title}</h2>

                <p className="event-description">{event.description}</p>

                <div className="event-info">
                  <p>📅 {new Date(event.date).toLocaleDateString()}</p>

                  <p>📍 {event.location}</p>

                  <p>🎟️ {event.availableSeats} seats available</p>
                </div>

                <Link to={`/events/${event._id}`} className="event-button">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Events;
