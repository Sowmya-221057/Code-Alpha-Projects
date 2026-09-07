import { useEffect, useState } from "react";
import api from "../services/api";
import "./AdminMenu.css";
function AdminMenu() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    available: true,
  });

  const [editingId, setEditingId] = useState(null);

  const fetchMenu = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/menu");

      setMenuItems(response.data.menuItems || []);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load menu items.");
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

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setMessage("");
      setError("");

      const data = {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        category: form.category,
        available: form.available,
      };

      if (editingId) {
        await api.put(`/menu/${editingId}`, data);
        setMessage("Menu item updated successfully.");
      } else {
        await api.post("/menu", data);
        setMessage("Menu item created successfully.");
      }

      setForm({
        name: "",
        description: "",
        price: "",
        category: "",
        available: true,
      });

      setEditingId(null);

      await fetchMenu();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to save menu item.");
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);

    setForm({
      name: item.name,
      description: item.description || "",
      price: item.price,
      category: item.category,
      available: item.available,
    });

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this menu item?",
    );

    if (!confirmed) {
      return;
    }

    try {
      setMessage("");
      setError("");

      await api.delete(`/menu/${id}`);

      setMessage("Menu item deleted successfully.");

      await fetchMenu();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to delete menu item.");
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);

    setForm({
      name: "",
      description: "",
      price: "",
      category: "",
      available: true,
    });

    setMessage("");
    setError("");
  };

  return (
    <div className="admin-menu-page">
      <div className="container">
        {/* Header */}
        <div className="mb-4">
          <span className="admin-menu-label">ADMIN PANEL</span>

          <h1 className="admin-menu-title mt-2">Menu Management</h1>

          <p className="admin-menu-subtitle">
            Add, edit, and delete restaurant menu items.
          </p>
        </div>

        {/* Messages */}
        {message && (
          <div className="admin-menu-success mb-4">
            <i className="bi bi-check-circle me-2"></i>
            {message}
          </div>
        )}

        {error && (
          <div className="admin-menu-error mb-4">
            <i className="bi bi-exclamation-circle me-2"></i>
            {error}
          </div>
        )}

        {/* Form */}
        <div className="admin-menu-card mb-5">
          <div className="admin-menu-card-body">
            <h4 className="admin-menu-section-title mb-4">
              <i
                className={`bi ${
                  editingId ? "bi-pencil-square" : "bi-plus-circle"
                } me-2`}
              ></i>

              {editingId ? "Edit Menu Item" : "Add Menu Item"}
            </h4>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                {/* Name */}
                <div className="col-md-6">
                  <label className="form-label admin-menu-label-text">
                    Item Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="form-control admin-menu-input"
                    placeholder="Example: Chicken Biryani"
                    required
                  />
                </div>

                {/* Category */}
                <div className="col-md-6">
                  <label className="form-label admin-menu-label-text">
                    Category
                  </label>

                  <input
                    type="text"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="form-control admin-menu-input"
                    placeholder="Example: Main Course"
                    required
                  />
                </div>

                {/* Price */}
                <div className="col-md-6">
                  <label className="form-label admin-menu-label-text">
                    Price
                  </label>

                  <div className="input-group admin-menu-input-group">
                    <span className="input-group-text">₹</span>

                    <input
                      type="number"
                      name="price"
                      value={form.price}
                      onChange={handleChange}
                      className="form-control admin-menu-input"
                      min="0"
                      step="0.01"
                      placeholder="250"
                      required
                    />
                  </div>
                </div>

                {/* Availability */}
                <div className="col-md-6">
                  <label className="form-label admin-menu-label-text">
                    Availability
                  </label>

                  <div className="form-check mt-2">
                    <input
                      type="checkbox"
                      name="available"
                      checked={form.available}
                      onChange={handleChange}
                      className="form-check-input admin-menu-checkbox"
                      id="available"
                    />

                    <label
                      className="form-check-label admin-menu-checkbox-label"
                      htmlFor="available"
                    >
                      Available for ordering
                    </label>
                  </div>
                </div>

                {/* Description */}
                <div className="col-12">
                  <label className="form-label admin-menu-label-text">
                    Description
                  </label>

                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    className="form-control admin-menu-input"
                    rows="3"
                    placeholder="Describe the dish..."
                  ></textarea>
                </div>

                {/* Buttons */}
                <div className="col-12">
                  <button type="submit" className="admin-menu-primary-btn me-2">
                    <i
                      className={`bi ${
                        editingId ? "bi-check-lg" : "bi-plus-lg"
                      } me-2`}
                    ></i>

                    {editingId ? "Update Item" : "Add Item"}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      className="admin-menu-cancel-btn"
                      onClick={handleCancelEdit}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Menu List */}
        <div className="admin-menu-card">
          <div className="admin-menu-card-body">
            <h4 className="admin-menu-section-title mb-4">
              <i className="bi bi-list-ul me-2"></i>
              Menu Items
            </h4>

            {/* Loading */}
            {loading ? (
              <div className="text-center py-5">
                <div
                  className="spinner-border admin-menu-spinner"
                  role="status"
                ></div>

                <p className="admin-menu-muted mt-3">Loading menu...</p>
              </div>
            ) : menuItems.length === 0 ? (
              <div className="admin-menu-empty">No menu items found.</div>
            ) : (
              <div className="table-responsive">
                <table className="table admin-menu-table align-middle">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {menuItems.map((item) => (
                      <tr key={item._id}>
                        {/* Name */}
                        <td>
                          <div className="admin-menu-item-name">
                            {item.name}
                          </div>

                          {item.description && (
                            <small className="admin-menu-description">
                              {item.description}
                            </small>
                          )}
                        </td>

                        {/* Category */}
                        <td>
                          <span className="admin-menu-category">
                            {item.category}
                          </span>
                        </td>

                        {/* Price */}
                        <td>
                          <span className="admin-menu-price">
                            ₹{item.price}
                          </span>
                        </td>

                        {/* Status */}
                        <td>
                          {item.available ? (
                            <span className="admin-menu-available">
                              Available
                            </span>
                          ) : (
                            <span className="admin-menu-unavailable">
                              Unavailable
                            </span>
                          )}
                        </td>

                        {/* Actions */}
                        <td className="text-end">
                          <button
                            className="admin-menu-edit-btn me-2"
                            onClick={() => handleEdit(item)}
                          >
                            <i className="bi bi-pencil me-1"></i>
                            Edit
                          </button>

                          <button
                            className="admin-menu-delete-btn"
                            onClick={() => handleDelete(item._id)}
                          >
                            <i className="bi bi-trash me-1"></i>
                            Delete
                          </button>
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

export default AdminMenu;
