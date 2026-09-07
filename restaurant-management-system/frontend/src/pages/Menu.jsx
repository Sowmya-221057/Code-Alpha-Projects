import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./Menu.css";

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMenu = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/menu");

      setMenuItems(response.data.menuItems || []);
    } catch (error) {
      setError(error.response?.data?.message || "Unable to load menu.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadMenu = async () => {
      await fetchMenu();
    };

    loadMenu();
  }, []);

  if (loading) {
    return (
      <div className="menu-page">
        <div className="container text-center">
          <div className="spinner-border menu-spinner" role="status"></div>

          <p className="mt-3 menu-muted">Loading menu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="menu-page">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="menu-label">Our Menu</span>

          <h1 className="menu-heading mt-2">Delicious Choices</h1>

          <p className="menu-subheading">
            Freshly prepared dishes for every taste.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="menu-error mb-4">
            <i className="bi bi-exclamation-circle me-2"></i>
            {error}
          </div>
        )}

        {/* Empty Menu */}
        {!error && menuItems.length === 0 && (
          <div className="menu-empty text-center">
            <i className="bi bi-info-circle me-2"></i>
            No menu items available right now.
          </div>
        )}

        {/* Menu Items */}
        <div className="row g-4">
          {menuItems.map((item) => (
            <div className="col-sm-6 col-lg-4" key={item._id}>
              <div className="menu-card">
                <div className="menu-card-body">
                  {/* Category + Availability */}
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <span className="menu-category">{item.category}</span>

                    {item.available ? (
                      <span className="menu-available">Available</span>
                    ) : (
                      <span className="menu-unavailable">Unavailable</span>
                    )}
                  </div>

                  {/* Food Icon */}
                  <div className="menu-food-icon">🍽️</div>

                  {/* Name */}
                  <h4 className="menu-item-name">{item.name}</h4>

                  {/* Description */}
                  <p className="menu-item-description">
                    {item.description || "A delicious choice from our menu."}
                  </p>

                  {/* Price + Order */}
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="menu-price">₹{item.price}</span>

                    {item.available ? (
                      <Link
                        to={`/orders?item=${item._id}`}
                        className="menu-order-btn"
                      >
                        <i className="bi bi-cart-plus me-2"></i>
                        Order
                      </Link>
                    ) : (
                      <button
                        className="btn btn-outline-secondary menu-disabled-btn"
                        disabled
                      >
                        Unavailable
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Menu;
