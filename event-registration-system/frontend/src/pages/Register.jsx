import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./Auth.css";

function Register() {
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
      const response = await api.post("/auth/register", formData);

      setMessage(
        "Registration successful! Please check your email and click the verification link before logging in.",
      );

      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        password: "",
      });
    } catch (error) {
      setSuccess(false);
      setMessage(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-wrapper">
        {/* Left Section */}
        <div className="auth-brand">
          <div className="brand-content">
            <div className="brand-logo">E</div>

            <h1>EventHub</h1>

            <p>
              Discover exciting events, connect with people, and never miss an
              experience.
            </p>

            <div className="brand-features">
              <div>
                <span>✓</span>
                Discover upcoming events
              </div>

              <div>
                <span>✓</span>
                Register in seconds
              </div>

              <div>
                <span>✓</span>
                Manage your registrations
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="auth-form-section">
          <div className="auth-card">
            <div className="auth-header">
              <h2>Create your account</h2>
              <p>Join EventHub and start exploring events.</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="input-group">
                <label htmlFor="name">Full Name</label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="email">Email Address</label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="password">Password</label>

                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength="6"
                />

                <small>Password must contain at least 6 characters.</small>
              </div>

              <button type="submit" className="auth-button">
                Create Account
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
              <div style={{ textAlign: "center", marginTop: "15px" }}>
                <Link to="/login">Go to Login</Link>
              </div>
            )}

            <div className="auth-footer">
              <span>Already have an account?</span>{" "}
              <Link to="/login">Sign in</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
