import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./Auth.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");
      setSuccess(false);

      const response = await api.post("/auth/forgot-password", {
        email,
      });

      setMessage(response.data.message);
      setSuccess(true);
      setEmail("");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to send password reset email",
      );
    } finally {
      setLoading(false);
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
              Reset your password securely and get back to managing your
              EventHub account.
            </p>

            <div className="brand-features">
              <div>
                <span>✓</span>
                Secure password reset
              </div>

              <div>
                <span>✓</span>
                Email verification
              </div>

              <div>
                <span>✓</span>
                Protected account
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="auth-form-section">
          <div className="auth-card">
            <div className="auth-header">
              <h2>Forgot Password?</h2>

              <p>
                Enter your email address and we will send you a password reset
                link.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="input-group">
                <label htmlFor="email">Email Address</label>

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="auth-button" disabled={loading}>
                {loading ? "Sending..." : "Send Reset Link"}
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

            <div className="auth-footer">
              Remember your password? <Link to="/login">Back to Login</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
