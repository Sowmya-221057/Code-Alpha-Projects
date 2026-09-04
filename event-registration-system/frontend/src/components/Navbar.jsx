import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      logout();
      navigate("/login");
    }
  };

  return (
    <nav
      style={{
        background: "#111827",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Logo */}
      <Link
        to="/"
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "22px",
          fontWeight: "700",
        }}
      >
        EventHub
      </Link>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Home
        </Link>

        <Link
          to="/events"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Events
        </Link>

        {/* Normal user only */}
        {user && user.role === "user" && (
          <Link
            to="/my-registrations"
            style={{
              color: "white",
              textDecoration: "none",
            }}
          >
            My Registrations
          </Link>
        )}

        {/* Organizer only */}
        {user && user.role === "organizer" && (
          <Link
            to="/organizer"
            style={{
              color: "white",
              textDecoration: "none",
            }}
          >
            Organizer
          </Link>
        )}

        {/* Logged-in user */}
        {user ? (
          <>
            <span
              style={{
                color: "#d1d5db",
              }}
            >
              Hi, {user.name}
            </span>

            <button
              onClick={handleLogout}
              style={{
                padding: "8px 15px",
                border: "none",
                borderRadius: "6px",
                background: "#ef4444",
                color: "white",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              style={{
                color: "white",
                textDecoration: "none",
              }}
            >
              Login
            </Link>

            <Link
              to="/register"
              style={{
                color: "white",
                textDecoration: "none",
              }}
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
