import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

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

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", form);

      const user = response.data.user;

      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/menu");
      }
    } catch (error) {
      setError(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="login-card">
              <div className="login-card-body">
                {/* Header */}
                <div className="text-center mb-4">
                  <i className="bi bi-box-arrow-in-right login-icon"></i>

                  <h2 className="login-title mt-3">Welcome Back</h2>

                  <p className="login-subtitle">
                    Login to your FoodHub account
                  </p>
                </div>

                {/* Error */}
                {error && (
                  <div className="login-error p-3 mb-4">
                    <i className="bi bi-exclamation-circle me-2"></i>
                    {error}
                  </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit}>
                  {/* Email */}
                  <div className="mb-3">
                    <label className="form-label login-label">Email</label>

                    <input
                      type="email"
                      name="email"
                      className="form-control login-input"
                      placeholder="Enter your email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Password */}
                  <div className="mb-2">
                    <label className="form-label login-label">Password</label>

                    <input
                      type="password"
                      name="password"
                      className="form-control login-input"
                      placeholder="Enter your password"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Forgot Password */}
                  <div className="text-end mb-4">
                    <Link to="/forgot-password" className="login-forgot">
                      Forgot Password?
                    </Link>
                  </div>

                  {/* Login Button */}
                  <button
                    type="submit"
                    className="login-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Logging in...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-box-arrow-in-right me-2"></i>
                        Login
                      </>
                    )}
                  </button>
                </form>

                {/* Register */}
                <div className="text-center mt-4">
                  <span className="login-text">Dont have an account?</span>{" "}
                  <Link to="/register" className="login-link">
                    Register
                  </Link>
                </div>

                <div className="login-divider"></div>

                {/* Admin Register */}
                <div className="text-center">
                  <span className="login-text">Are you an admin?</span>{" "}
                  <Link to="/admin-register" className="login-link">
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

export default Login;
