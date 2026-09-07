import { Link, NavLink, useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminNavbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.log("Logout error:", error);
    }

    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand fw-bold" to="/admin">
          <i className="bi bi-shop me-2"></i>
          Restaurant Admin
        </Link>

        {/* Mobile menu button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#adminNavbar"
          aria-controls="adminNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation links */}
        <div className="collapse navbar-collapse" id="adminNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <NavLink className="nav-link" to="/admin">
                <i className="bi bi-speedometer2 me-1"></i>
                Dashboard
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/admin/menu">
                <i className="bi bi-card-list me-1"></i>
                Menu
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/admin/tables">
                <i className="bi bi-grid-3x3-gap me-1"></i>
                Tables
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/admin/inventory">
                <i className="bi bi-box-seam me-1"></i>
                Inventory
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/admin/orders">
                <i className="bi bi-receipt me-1"></i>
                Orders
              </NavLink>
            </li>

            <li className="nav-item ms-lg-2">
              <button
                className="btn btn-outline-light btn-sm"
                onClick={handleLogout}
              >
                <i className="bi bi-box-arrow-right me-1"></i>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default AdminNavbar;
