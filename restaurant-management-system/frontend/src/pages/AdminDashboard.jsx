import { Link } from "react-router-dom";
import "./AdminDashboard.css";
function AdminDashboard() {
  return (
    <div className="admin-dashboard-page">
      <div className="container">
        {/* Header */}
        <div className="mb-5">
          <span className="admin-dashboard-label">ADMIN PANEL</span>

          <h1 className="admin-dashboard-title mt-2">Restaurant Dashboard</h1>

          <p className="admin-dashboard-subtitle">
            Manage your restaurant menu, tables, inventory, and orders.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="row g-4">
          {/* Menu */}
          <div className="col-md-6 col-lg-3">
            <div className="admin-dashboard-card">
              <div className="admin-dashboard-icon">
                <i className="bi bi-egg-fried"></i>
              </div>

              <h4 className="admin-dashboard-card-title">Menu</h4>

              <p className="admin-dashboard-card-text">
                Add, edit, and remove menu items.
              </p>

              <Link to="/admin/menu" className="admin-dashboard-btn">
                Manage Menu
              </Link>
            </div>
          </div>

          {/* Tables */}
          <div className="col-md-6 col-lg-3">
            <div className="admin-dashboard-card">
              <div className="admin-dashboard-icon">
                <i className="bi bi-grid-3x3-gap"></i>
              </div>

              <h4 className="admin-dashboard-card-title">Tables</h4>

              <p className="admin-dashboard-card-text">
                Manage restaurant tables and capacity.
              </p>

              <Link to="/admin/tables" className="admin-dashboard-btn">
                Manage Tables
              </Link>
            </div>
          </div>

          {/* Inventory */}
          <div className="col-md-6 col-lg-3">
            <div className="admin-dashboard-card">
              <div className="admin-dashboard-icon">
                <i className="bi bi-box-seam"></i>
              </div>

              <h4 className="admin-dashboard-card-title">Inventory</h4>

              <p className="admin-dashboard-card-text">
                Manage stock and inventory items.
              </p>

              <Link to="/admin/inventory" className="admin-dashboard-btn">
                Manage Inventory
              </Link>
            </div>
          </div>

          {/* Orders */}
          <div className="col-md-6 col-lg-3">
            <div className="admin-dashboard-card">
              <div className="admin-dashboard-icon">
                <i className="bi bi-receipt"></i>
              </div>

              <h4 className="admin-dashboard-card-title">Orders</h4>

              <p className="admin-dashboard-card-text">
                View orders and update order status.
              </p>

              <Link to="/admin/orders" className="admin-dashboard-btn">
                Manage Orders
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
