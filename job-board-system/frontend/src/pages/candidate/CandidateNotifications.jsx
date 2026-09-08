import { useEffect, useState } from "react";
import axios from "axios";

import "../../css/notifications.css";

function CandidateNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/notifications",
        {
          withCredentials: true,
        },
      );

      setNotifications(response.data.notifications);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load notifications.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/notifications/${id}/read`,
        {},
        {
          withCredentials: true,
        },
      );

      fetchNotifications();
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to mark notification as read.",
      );
    }
  };

  return (
    <main className="notifications-page">
      <div className="container">
        <section className="notifications-header">
          <p className="dashboard-label">CANDIDATE</p>

          <h1>Notifications</h1>

          <p>
            Stay updated about your applications and application status changes.
          </p>
        </section>

        {loading && (
          <p className="notifications-message">Loading notifications...</p>
        )}

        {error && <div className="error-message">{error}</div>}

        {!loading && !error && notifications.length === 0 && (
          <div className="notifications-empty">
            <h2>No notifications</h2>

            <p>You dont have any notifications yet.</p>
          </div>
        )}

        {!loading && !error && notifications.length > 0 && (
          <section className="notifications-list">
            {notifications.map((notification) => (
              <div
                className={`notification-card ${
                  notification.isRead
                    ? "notification-read"
                    : "notification-unread"
                }`}
                key={notification._id}
              >
                <div className="notification-main">
                  <span className="notification-icon">🔔</span>

                  <div className="notification-content">
                    <p>{notification.message}</p>

                    <small>
                      {new Date(notification.createdAt).toLocaleString()}
                    </small>
                  </div>
                </div>

                {!notification.isRead && (
                  <button
                    onClick={() => markAsRead(notification._id)}
                    className="read-button"
                  >
                    Mark as read
                  </button>
                )}
              </div>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

export default CandidateNotifications;
