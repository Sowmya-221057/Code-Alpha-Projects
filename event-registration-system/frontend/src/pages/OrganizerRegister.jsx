import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./Auth.css";

function OrganizerRegister() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/organizer/register", formData);

      setMessage(
        "Organizer account created successfully! Please check your email and click the verification link before logging in.",
      );

      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        password: "",
      });
    } catch (error) {
      setSuccess(false);

      setMessage(
        error.response?.data?.message || "Organizer registration failed",
      );
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-wrapper">
        <div className="auth-brand">
          <div className="brand-content">
            <div className="brand-logo">E</div>

            <h1>EventHub</h1>

            <p>
              Create and manage events with ease. Join EventHub as an organizer
              and build great experiences.
            </p>

            <div className="brand-features">
              <div>
                <span>✓</span>
                Create and manage events
              </div>

              <div>
                <span>✓</span>
                Manage event registrations
              </div>

              <div>
                <span>✓</span>
                Connect with attendees
              </div>
            </div>
          </div>
        </div>

        <div className="auth-form-section">
          <div className="auth-card">
            <div className="auth-header">
              <h2>Become an Organizer</h2>
              <p>Create your organizer account</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Name</label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="input-group">
                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="input-group">
                <label>Password</label>

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  minLength="6"
                />
              </div>

              <button type="submit" className="auth-button">
                Create Organizer Account
              </button>
            </form>

            {message && (
              <p
                className="auth-message"
                style={{
                  color: success ? "#16a34a" : "#dc2626",
                  lineHeight: "1.5",
                }}
              >
                {message}
              </p>
            )}

            {success && (
              <div
                style={{
                  textAlign: "center",
                  marginTop: "15px",
                }}
              >
                <Link to="/login">Go to Login</Link>
              </div>
            )}

            <div className="auth-footer">
              Already have an account? <Link to="/login">Login</Link>
            </div>

            <div className="auth-footer">
              Want a normal account?{" "}
              <Link to="/register">Register as User</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrganizerRegister;
