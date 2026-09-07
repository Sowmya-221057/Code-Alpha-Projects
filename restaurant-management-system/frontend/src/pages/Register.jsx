import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/register", form);

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="register-card">
              <div className="register-card-body">
                {/* Header */}
                <div className="text-center mb-4">
                  <i className="bi bi-person-plus register-icon"></i>

                  <h2 className="register-title mt-3">Create Account</h2>

                  <p className="register-subtitle">Join FoodHub today</p>
                </div>

                {/* Success Message */}
                {message && (
                  <div className="register-success p-3 mb-4">
                    <i className="bi bi-check-circle me-2"></i>
                    {message}
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="register-error p-3 mb-4">
                    <i className="bi bi-exclamation-circle me-2"></i>
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {/* Name */}
                  <div className="mb-3">
                    <label className="form-label register-label">Name</label>

                    <input
                      type="text"
                      name="name"
                      className="form-control register-input"
                      placeholder="Enter your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="mb-3">
                    <label className="form-label register-label">Email</label>

                    <input
                      type="email"
                      name="email"
                      className="form-control register-input"
                      placeholder="Enter your email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Password */}
                  <div className="mb-4">
                    <label className="form-label register-label">
                      Password
                    </label>

                    <input
                      type="password"
                      name="password"
                      className="form-control register-input"
                      placeholder="Create a password"
                      value={form.password}
                      onChange={handleChange}
                      minLength="6"
                      required
                    />
                  </div>

                  {/* Button */}
                  <button
                    type="submit"
                    className="register-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Creating account...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-person-plus me-2"></i>
                        Create Account
                      </>
                    )}
                  </button>
                </form>

                {/* Login */}
                <div className="text-center mt-4">
                  <span className="register-text">
                    Already have an account?
                  </span>{" "}
                  <Link to="/login" className="register-link">
                    Login
                  </Link>
                </div>

                <div className="register-divider"></div>

                {/* Admin Registration */}
                <div className="text-center">
                  <span className="register-text">Are you an admin?</span>{" "}
                  <Link to="/admin-register" className="register-link">
                    Register as Admin
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
