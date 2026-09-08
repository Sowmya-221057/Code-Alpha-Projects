import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

import "../css/navbar.css";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/auth/logout",
        {},
        { withCredentials: true },
      );

      logout();
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Job<span>Board</span>
        </Link>

        <div className="navbar-links">
          <Link to="/">Home</Link>

          <Link to="/jobs">Find Jobs</Link>

          {!user ? (
            <>
              <Link to="/login">Login</Link>

              <Link to="/register" className="navbar-register">
                Register
              </Link>
            </>
          ) : user.role === "candidate" ? (
            <>
              <Link to="/candidate/dashboard">Dashboard</Link>

              <Link to="/candidate/resume">Resume</Link>

              <Link to="/candidate/applications">Applications</Link>

              <Link to="/candidate/notifications">Notifications</Link>

              <button onClick={handleLogout} className="navbar-logout">
                Logout
              </button>
            </>
          ) : user.role === "employer" ? (
            <>
              <Link to="/employer/dashboard">Dashboard</Link>

              <Link to="/employer/post-job">Post Job</Link>

              <Link to="/employer/jobs">My Jobs</Link>

              <Link to="/employer/applications">Applications</Link>

              <Link to="/employer/notifications">Notifications</Link>

              <button onClick={handleLogout} className="navbar-logout">
                Logout
              </button>
            </>
          ) : (
            <button onClick={handleLogout} className="navbar-logout">
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
