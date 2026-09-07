import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./AdminRegister.css";
function AdminRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    adminKey: "",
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
      const response = await api.post("/auth/admin-register", form);

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      setError(error.response?.data?.message || "Admin registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-register-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="admin-register-card">
              <div className="admin-register-card-body">
                {/* Header */}
                <div className="text-center mb-4">
                  <i className="bi bi-person-badge admin-register-icon"></i>

                  <h2 className="admin-register-title mt-3">
                    Admin Registration
                  </h2>

                  <p className="admin-register-subtitle">
                    Create a FoodHub admin account
                  </p>
                </div>

                {/* Messages */}
                {message && (
                  <div className="alert admin-register-success">
                    <i className="bi bi-check-circle me-2"></i>
                    {message}
                  </div>
                )}

                {error && (
                  <div className="alert admin-register-error">
                    <i className="bi bi-exclamation-circle me-2"></i>
                    {error}
                  </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="admin-register-label mb-2">Name</label>

                    <input
                      type="text"
                      name="name"
                      className="form-control admin-register-input"
                      placeholder="Enter admin name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="admin-register-label mb-2">Email</label>

                    <input
                      type="email"
                      name="email"
                      className="form-control admin-register-input"
                      placeholder="Enter admin email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="admin-register-label mb-2">
                      Password
                    </label>

                    <input
                      type="password"
                      name="password"
                      className="form-control admin-register-input"
                      placeholder="Create a password"
                      value={form.password}
                      onChange={handleChange}
                      minLength="6"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="admin-register-label mb-2">
                      Admin Registration Key
                    </label>

                    <input
                      type="password"
                      name="adminKey"
                      className="form-control admin-register-input"
                      placeholder="Enter admin registration key"
                      value={form.adminKey}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="admin-register-key-note mb-4">
                    <i className="bi bi-shield-lock me-2"></i>
                    The admin registration key is required to create an
                    administrator account.
                  </div>

                  <button
                    type="submit"
                    className="admin-register-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Creating admin account...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-person-plus me-2"></i>
                        Register as Admin
                      </>
                    )}
                  </button>
                </form>

                <div className="admin-register-divider"></div>

                {/* Login */}
                <div className="text-center">
                  <span className="admin-register-text">
                    Already have an account?
                  </span>{" "}
                  <Link to="/login" className="admin-register-link">
                    Login
                  </Link>
                </div>

                {/* User Registration */}
                <div className="text-center mt-3">
                  <span className="admin-register-text">Not an admin?</span>{" "}
                  <Link to="/register" className="admin-register-link">
                    Register as User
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

export default AdminRegister;
