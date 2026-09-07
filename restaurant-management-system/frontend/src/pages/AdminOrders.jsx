import { useEffect, useState } from "react";
import api from "../services/api";
import "./AdminOrders.css";
function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const response = await api.get("/orders/admin/all");
      setOrders(response.data.orders);
    } catch (error) {
      console.error("Failed to fetch orders", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, {
        status,
      });

      fetchOrders();
    } catch (error) {
      console.error("Failed to update order status", error);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "pending":
        return "bg-warning text-dark";

      case "preparing":
        return "bg-info text-dark";

      case "completed":
        return "bg-success";

      case "cancelled":
        return "bg-danger";

      default:
        return "bg-secondary";
    }
  };
  return (
    <div className="admin-orders-page">
      <div className="container">
        {/* Heading */}
        <div className="mb-5">
          <span className="admin-orders-label">RESTAURANT ADMIN</span>

          <h2 className="admin-orders-title mt-2">Order Management</h2>

          <p className="admin-orders-subtitle">
            View and manage all customer orders.
          </p>
        </div>

        {/* Orders Card */}
        <div className="admin-orders-card">
          <div className="admin-orders-card-body">
            <h5 className="admin-orders-section-title mb-4">
              <i className="bi bi-receipt me-2"></i>
              Customer Orders
            </h5>

            {orders.length === 0 ? (
              <div className="text-center admin-orders-empty">
                <i className="bi bi-receipt admin-orders-empty-icon"></i>

                <p className="mt-3 mb-0">No orders found.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table admin-orders-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Update Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id}>
                        {/* Customer */}
                        <td>
                          <div className="admin-order-customer">
                            {order.user?.name || "Unknown"}
                          </div>

                          <div className="admin-order-email">
                            {order.user?.email || ""}
                          </div>
                        </td>

                        {/* Items */}
                        <td>
                          <div className="admin-order-items">
                            {order.items.map((item, index) => (
                              <div key={index} className="admin-order-item">
                                {item.menuItem?.name || "Unknown Item"}
                                {" × "}
                                {item.quantity}
                              </div>
                            ))}
                          </div>
                        </td>

                        {/* Total */}
                        <td>
                          <span className="admin-order-total">
                            ₹{order.totalAmount}
                          </span>
                        </td>

                        {/* Status */}
                        <td>
                          <span
                            className={`admin-order-status ${
                              order.status === "pending"
                                ? "admin-order-status-pending"
                                : order.status === "preparing"
                                  ? "admin-order-status-preparing"
                                  : order.status === "completed"
                                    ? "admin-order-status-completed"
                                    : order.status === "cancelled"
                                      ? "admin-order-status-cancelled"
                                      : ""
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>

                        {/* Date */}
                        <td>
                          <span className="admin-order-date">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </td>

                        {/* Update Status */}
                        <td>
                          <select
                            className="admin-order-select"
                            value={order.status}
                            onChange={(e) =>
                              updateStatus(order._id, e.target.value)
                            }
                          >
                            <option value="pending">Pending</option>

                            <option value="preparing">Preparing</option>

                            <option value="completed">Completed</option>

                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminOrders;
