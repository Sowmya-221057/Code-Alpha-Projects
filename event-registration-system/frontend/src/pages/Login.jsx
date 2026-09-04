import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setMessage("");

      const response = await api.post("/auth/login", formData);

      const { user } = response.data;

      // Update AuthContext
      login(user);

      setMessage("Login successful");

      navigate("/");
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-wrapper">
        {/* Left Side */}
        <div className="auth-brand">
          <div className="brand-content">
            <div className="brand-logo">E</div>

            <h1>EventHub</h1>

            <p>
              Discover events, register for them, and manage your event
              experience easily.
            </p>

            <div className="brand-features">
              <div>
                <span>✓</span>
                Discover exciting events
              </div>

              <div>
                <span>✓</span>
                Register with ease
              </div>

              <div>
                <span>✓</span>
                Manage your registrations
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="auth-form-section">
          <div className="auth-card">
            <div className="auth-header">
              <h2>Welcome Back</h2>

              <p>Login to your EventHub account</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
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
                  placeholder="Enter your password"
                  required
                />
              </div>
              <div style={{ textAlign: "right", marginTop: "8px" }}>
                <Link to="/forgot-password">Forgot Password?</Link>
              </div>
              <button type="submit" className="auth-button">
                Login
              </button>
            </form>

            {message && <p className="auth-message">{message}</p>}

            <div className="auth-footer">
              Dont have an account? <Link to="/register">Register</Link>
            </div>

            <div className="auth-footer">
              Want to organize events?{" "}
              <Link to="/organizer/register">Register as Organizer</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
