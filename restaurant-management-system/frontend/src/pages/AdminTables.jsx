import { useEffect, useState } from "react";
import api from "../services/api";
import "./AdminTables.css";
function AdminTables() {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    tableNumber: "",
    capacity: "",
    status: "available",
  });

  const [editingId, setEditingId] = useState(null);

  const fetchTables = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/tables");

      setTables(response.data.tables || []);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load tables.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadTables = async () => {
      await fetchTables();
    };

    loadTables();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setMessage("");
      setError("");

      if (editingId) {
        await api.put(`/tables/${editingId}`, {
          capacity: Number(form.capacity),
          status: form.status,
        });

        setMessage("Table updated successfully.");
      } else {
        await api.post("/tables", {
          tableNumber: Number(form.tableNumber),
          capacity: Number(form.capacity),
        });

        setMessage("Table created successfully.");
      }

      setForm({
        tableNumber: "",
        capacity: "",
        status: "available",
      });

      setEditingId(null);

      await fetchTables();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to save table.");
    }
  };

  const handleEdit = (table) => {
    setEditingId(table._id);

    setForm({
      tableNumber: table.tableNumber,
      capacity: table.capacity,
      status: table.status,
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
      "Are you sure you want to delete this table?",
    );

    if (!confirmed) {
      return;
    }

    try {
      setMessage("");
      setError("");

      await api.delete(`/tables/${id}`);

      setMessage("Table deleted successfully.");

      await fetchTables();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to delete table.");
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);

    setForm({
      tableNumber: "",
      capacity: "",
      status: "available",
    });

    setMessage("");
    setError("");
  };

  const getStatusBadge = (status) => {
    if (status === "available") {
      return "text-bg-success";
    }

    if (status === "reserved") {
      return "text-bg-warning";
    }

    return "text-bg-danger";
  };

  return (
    <div className="admin-tables-page">
      <div className="container">
        {/* Header */}
        <div className="mb-4">
          <span className="admin-tables-label">ADMIN PANEL</span>

          <h1 className="admin-tables-title mt-2">Table Management</h1>

          <p className="admin-tables-subtitle">
            Add, edit, and manage restaurant tables.
          </p>
        </div>

        {/* Messages */}
        {message && (
          <div className="admin-tables-success mb-4">
            <i className="bi bi-check-circle me-2"></i>
            {message}
          </div>
        )}

        {error && (
          <div className="admin-tables-error mb-4">
            <i className="bi bi-exclamation-circle me-2"></i>
            {error}
          </div>
        )}

        {/* Form */}
        <div className="admin-tables-card mb-5">
          <div className="admin-tables-card-body">
            <h4 className="admin-tables-section-title mb-4">
              <i
                className={`bi ${
                  editingId ? "bi-pencil-square" : "bi-plus-circle"
                } me-2`}
              ></i>

              {editingId ? "Edit Table" : "Add Table"}
            </h4>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                {/* Table Number */}
                <div className="col-md-4">
                  <label className="form-label admin-tables-label-text">
                    Table Number
                  </label>

                  <input
                    type="number"
                    name="tableNumber"
                    value={form.tableNumber}
                    onChange={handleChange}
                    className="form-control admin-tables-input"
                    min="1"
                    placeholder="Example: 1"
                    disabled={Boolean(editingId)}
                    required
                  />
                </div>

                {/* Capacity */}
                <div className="col-md-4">
                  <label className="form-label admin-tables-label-text">
                    Capacity
                  </label>

                  <input
                    type="number"
                    name="capacity"
                    value={form.capacity}
                    onChange={handleChange}
                    className="form-control admin-tables-input"
                    min="1"
                    placeholder="Example: 4"
                    required
                  />
                </div>

                {/* Status */}
                <div className="col-md-4">
                  <label className="form-label admin-tables-label-text">
                    Status
                  </label>

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="form-select admin-tables-select"
                    disabled={!editingId}
                  >
                    <option value="available">Available</option>
                    <option value="reserved">Reserved</option>
                    <option value="occupied">Occupied</option>
                  </select>
                </div>

                {/* Buttons */}
                <div className="col-12">
                  <button
                    type="submit"
                    className="admin-tables-primary-btn me-2"
                  >
                    <i
                      className={`bi ${
                        editingId ? "bi-check-lg" : "bi-plus-lg"
                      } me-2`}
                    ></i>

                    {editingId ? "Update Table" : "Add Table"}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      className="admin-tables-cancel-btn"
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

        {/* Tables */}
        <div className="admin-tables-card">
          <div className="admin-tables-card-body">
            <h4 className="admin-tables-section-title mb-4">
              <i className="bi bi-grid-3x3-gap me-2"></i>
              Restaurant Tables
            </h4>

            {loading ? (
              <div className="text-center py-5">
                <div
                  className="spinner-border admin-tables-spinner"
                  role="status"
                ></div>

                <p className="admin-tables-muted mt-3">Loading tables...</p>
              </div>
            ) : tables.length === 0 ? (
              <div className="admin-tables-empty">No tables found.</div>
            ) : (
              <div className="table-responsive">
                <table className="table admin-tables-table align-middle">
                  <thead>
                    <tr>
                      <th>Table</th>
                      <th>Capacity</th>
                      <th>Status</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {tables.map((table) => (
                      <tr key={table._id}>
                        {/* Table Number */}
                        <td>
                          <span className="admin-table-number">
                            Table {table.tableNumber}
                          </span>
                        </td>

                        {/* Capacity */}
                        <td>
                          <span className="admin-table-capacity">
                            <i className="bi bi-people me-2"></i>
                            {table.capacity} people
                          </span>
                        </td>

                        {/* Status */}
                        <td>
                          <span
                            className={`admin-table-status ${
                              table.status === "available"
                                ? "admin-table-status-available"
                                : table.status === "reserved"
                                  ? "admin-table-status-reserved"
                                  : "admin-table-status-occupied"
                            }`}
                          >
                            {table.status.charAt(0).toUpperCase() +
                              table.status.slice(1)}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="text-end">
                          <button
                            className="admin-table-edit-btn me-2"
                            onClick={() => handleEdit(table)}
                          >
                            <i className="bi bi-pencil me-1"></i>
                            Edit
                          </button>

                          <button
                            className="admin-table-delete-btn"
                            onClick={() => handleDelete(table._id)}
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

export default AdminTables;
