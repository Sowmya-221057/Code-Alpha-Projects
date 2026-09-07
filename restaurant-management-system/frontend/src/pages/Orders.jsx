import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import "./Orders.css";
function Orders() {
  const [searchParams] = useSearchParams();
  const selectedItemId = searchParams.get("item");

  const [menuItems, setMenuItems] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [orders, setOrders] = useState([]);

  const [loadingMenu, setLoadingMenu] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Load menu
  const fetchMenu = async () => {
    try {
      setLoadingMenu(true);

      const response = await api.get("/menu");

      const items = response.data.menuItems || [];

      setMenuItems(items);

      // If user clicked Order from Menu page,
      // automatically select that particular item
      if (selectedItemId) {
        const selectedItem = items.find((item) => item._id === selectedItemId);

        if (selectedItem && selectedItem.available) {
          setQuantities({
            [selectedItemId]: 1,
          });
        }
      }
    } catch (error) {
      setError(error.response?.data?.message || "Unable to load menu.");
    } finally {
      setLoadingMenu(false);
    }
  };

  // Load user's orders
  const fetchOrders = async () => {
    try {
      setLoadingOrders(true);

      const response = await api.get("/orders/my");

      setOrders(response.data.orders || []);
    } catch (error) {
      if (error.response?.status === 401) {
        setOrders([]);
      } else {
        setError(error.response?.data?.message || "Unable to load orders.");
      }
    } finally {
      setLoadingOrders(false);
    }
  };

  // Load data when page opens
  useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchMenu(), fetchOrders()]);
    };

    loadData();
  }, [selectedItemId]);

  // Show only selected item when user
  // came from Menu -> Order
  const displayedMenuItems = selectedItemId
    ? menuItems.filter((item) => item._id === selectedItemId)
    : menuItems;

  // Increase quantity
  const increaseQuantity = (id) => {
    setQuantities((previous) => ({
      ...previous,
      [id]: (previous[id] || 0) + 1,
    }));
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setQuantities((previous) => {
      const currentQuantity = previous[id] || 0;

      if (currentQuantity <= 1) {
        const updated = { ...previous };
        delete updated[id];
        return updated;
      }

      return {
        ...previous,
        [id]: currentQuantity - 1,
      };
    });
  };

  // Calculate total
  const calculateTotal = () => {
    return displayedMenuItems.reduce((total, item) => {
      const quantity = quantities[item._id] || 0;

      return total + item.price * quantity;
    }, 0);
  };

  // Place order
  const handlePlaceOrder = async () => {
    setMessage("");
    setError("");

    const items = displayedMenuItems
      .filter((item) => quantities[item._id] > 0)
      .map((item) => ({
        menuItem: item._id,
        quantity: quantities[item._id],
      }));

    if (items.length === 0) {
      setError("Please select at least one item.");
      return;
    }

    try {
      setPlacingOrder(true);

      await api.post("/orders", {
        items,
      });

      setMessage("Order placed successfully!");

      setQuantities({});

      await fetchOrders();
    } catch (error) {
      if (error.response?.status === 401) {
        setError("Please login first to place an order.");
      } else {
        setError(error.response?.data?.message || "Unable to place order.");
      }
    } finally {
      setPlacingOrder(false);
    }
  };
  return (
    <div className="orders-page">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="orders-label">ORDERS</span>

          <h1 className="orders-heading mt-2">Order Your Favorite Food</h1>

          <p className="orders-subheading">
            Choose your dishes and place your order.
          </p>
        </div>

        {/* Success Message */}
        {message && (
          <div className="orders-success mb-4">
            <i className="bi bi-check-circle me-2"></i>
            {message}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="orders-error mb-4">
            <i className="bi bi-exclamation-circle me-2"></i>
            {error}
          </div>
        )}

        <div className="row g-4">
          {/* Menu Section */}
          <div className="col-lg-8">
            <div className="orders-card">
              <div className="orders-card-body">
                <h4 className="orders-section-title mb-4">
                  <i className="bi bi-menu-button-wide me-2"></i>
                  Menu
                </h4>

                {/* Loading */}
                {loadingMenu && (
                  <div className="text-center py-5">
                    <div
                      className="spinner-border orders-spinner"
                      role="status"
                    ></div>

                    <p className="orders-muted mt-3">Loading menu...</p>
                  </div>
                )}

                {/* Empty Menu */}
                {!loadingMenu && displayedMenuItems.length === 0 && (
                  <div className="orders-empty text-center">
                    No menu items available.
                  </div>
                )}

                {/* Menu Items */}
                {!loadingMenu && displayedMenuItems.length > 0 && (
                  <div className="row g-3">
                    {displayedMenuItems.map((item) => {
                      const quantity = quantities[item._id] || 0;

                      return (
                        <div className="col-md-6" key={item._id}>
                          <div className="order-menu-item">
                            {/* Category + Availability */}
                            <div className="d-flex justify-content-between align-items-center mb-3 gap-2">
                              <span className="order-category">
                                {item.category}
                              </span>

                              {item.available ? (
                                <span className="order-available">
                                  Available
                                </span>
                              ) : (
                                <span className="order-unavailable">
                                  Unavailable
                                </span>
                              )}
                            </div>

                            {/* Name */}
                            <h5 className="order-item-name">{item.name}</h5>

                            {/* Description */}
                            <p className="order-item-description">
                              {item.description ||
                                "Delicious food from our restaurant."}
                            </p>

                            {/* Price + Quantity */}
                            <div className="d-flex justify-content-between align-items-center mt-3">
                              <span className="order-price">₹{item.price}</span>

                              {item.available ? (
                                <div className="d-flex align-items-center gap-2">
                                  <button
                                    className="quantity-btn"
                                    onClick={() => decreaseQuantity(item._id)}
                                    disabled={quantity === 0}
                                  >
                                    <i className="bi bi-dash"></i>
                                  </button>

                                  <span className="quantity-number">
                                    {quantity}
                                  </span>

                                  <button
                                    className="quantity-add-btn"
                                    onClick={() => increaseQuantity(item._id)}
                                  >
                                    <i className="bi bi-plus"></i>
                                  </button>
                                </div>
                              ) : (
                                <button
                                  className="btn btn-sm btn-outline-secondary"
                                  disabled
                                >
                                  Unavailable
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="orders-card order-summary">
              <div className="orders-card-body">
                <h4 className="orders-section-title mb-4">
                  <i className="bi bi-cart3 me-2"></i>
                  Order Summary
                </h4>

                {/* Selected Items */}
                {displayedMenuItems
                  .filter((item) => quantities[item._id] > 0)
                  .map((item) => (
                    <div
                      className="order-summary-item d-flex justify-content-between"
                      key={item._id}
                    >
                      <div>
                        <div className="order-summary-name">{item.name}</div>

                        <small className="order-summary-detail">
                          {quantities[item._id]} × ₹{item.price}
                        </small>
                      </div>

                      <span className="order-summary-price">
                        ₹{item.price * quantities[item._id]}
                      </span>
                    </div>
                  ))}

                {/* Total */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <span className="order-total-label">Total</span>

                  <span className="order-total">₹{calculateTotal()}</span>
                </div>

                {/* Place Order */}
                <button
                  className="place-order-btn"
                  onClick={handlePlaceOrder}
                  disabled={placingOrder || calculateTotal() === 0}
                >
                  {placingOrder ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                      ></span>
                      Placing Order...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check2-circle me-2"></i>
                      Place Order
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* My Orders */}
        <div className="orders-card mt-5">
          <div className="orders-card-body">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="orders-section-title mb-0">
                <i className="bi bi-receipt me-2"></i>
                My Orders
              </h4>

              <span className="my-orders-count">{orders.length}</span>
            </div>

            {/* Loading Orders */}
            {loadingOrders && (
              <div className="text-center py-4">
                <div
                  className="spinner-border orders-spinner"
                  role="status"
                ></div>

                <p className="orders-muted mt-3">Loading orders...</p>
              </div>
            )}

            {/* No Orders */}
            {!loadingOrders && orders.length === 0 && (
              <div className="text-center py-4">
                <i className="bi bi-receipt display-5 orders-muted"></i>

                <h5 className="mt-3">No orders yet</h5>

                <p className="orders-muted mb-0">
                  Your orders will appear here.
                </p>
              </div>
            )}

            {/* Orders */}
            {!loadingOrders && orders.length > 0 && (
              <div className="d-flex flex-column gap-3">
                {orders.map((order) => (
                  <div className="my-order" key={order._id}>
                    {/* Order Header */}
                    <div className="d-flex justify-content-between align-items-start gap-3">
                      <div>
                        <h6 className="my-order-id">
                          Order #{order._id.slice(-6).toUpperCase()}
                        </h6>

                        <small className="my-order-date">
                          {order.createdAt
                            ? new Date(order.createdAt).toLocaleString()
                            : ""}
                        </small>
                      </div>

                      {/* Status */}
                      <span
                        className={`order-status ${
                          order.status === "completed"
                            ? "order-status-completed"
                            : order.status === "preparing"
                              ? "order-status-preparing"
                              : order.status === "cancelled"
                                ? "order-status-cancelled"
                                : "order-status-pending"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <div className="my-order-divider"></div>

                    {/* Order Items */}
                    {order.items?.map((item, index) => (
                      <div
                        className="d-flex justify-content-between mb-2"
                        key={index}
                      >
                        <span className="my-order-item">
                          {item.menuItem?.name || "Menu item"} × {item.quantity}
                        </span>

                        <span className="my-order-item-price">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    ))}

                    <div className="my-order-divider"></div>

                    {/* Order Total */}
                    <div className="d-flex justify-content-between">
                      <span className="my-order-total-label">Total</span>

                      <span className="my-order-total">
                        ₹{order.totalAmount}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Orders;
