import { useEffect, useState } from "react";
import api from "../services/api";
import "./AdminInventory.css";
function AdminInventory() {
  const [inventory, setInventory] = useState([]);

  const [form, setForm] = useState({
    itemName: "",
    quantity: "",
    unit: "",
    minimumStock: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    quantity: "",
    minimumStock: "",
  });

  const fetchInventory = async () => {
    try {
      const response = await api.get("/inventory");
      setInventory(response.data.inventory);
    } catch (error) {
      console.error("Failed to fetch inventory", error);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddItem = async (e) => {
    e.preventDefault();

    try {
      await api.post("/inventory", {
        itemName: form.itemName,
        quantity: Number(form.quantity),
        unit: form.unit,
        minimumStock: Number(form.minimumStock),
      });

      setForm({
        itemName: "",
        quantity: "",
        unit: "",
        minimumStock: "",
      });

      fetchInventory();
    } catch (error) {
      console.error("Failed to add inventory item", error);
    }
  };

  const startEdit = (item) => {
    setEditingId(item._id);

    setEditForm({
      quantity: item.quantity,
      minimumStock: item.minimumStock,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (id) => {
    try {
      await api.put(`/inventory/${id}`, {
        quantity: Number(editForm.quantity),
        minimumStock: Number(editForm.minimumStock),
      });

      setEditingId(null);
      fetchInventory();
    } catch (error) {
      console.error("Failed to update inventory", error);
    }
  };

  return (
    <div className="admin-inventory-page">
      <div className="container">
        <div className="mb-5">
          <span className="admin-inventory-label">RESTAURANT ADMIN</span>

          <h2 className="admin-inventory-title mt-2">Inventory Management</h2>

          <p className="admin-inventory-subtitle">
            Add and manage restaurant inventory items.
          </p>
        </div>

        {/* Add Inventory Item */}
        <div className="admin-inventory-card mb-5">
          <div className="admin-inventory-card-body">
            <h5 className="admin-inventory-section-title mb-4">
              <i className="bi bi-box-seam me-2"></i>
              Add Inventory Item
            </h5>

            <form onSubmit={handleAddItem}>
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="admin-inventory-label-text mb-2">
                    Item Name
                  </label>

                  <input
                    type="text"
                    name="itemName"
                    className="form-control admin-inventory-input"
                    value={form.itemName}
                    onChange={handleChange}
                    placeholder="Example: Rice"
                    required
                  />
                </div>

                <div className="col-md-3">
                  <label className="admin-inventory-label-text mb-2">
                    Quantity
                  </label>

                  <input
                    type="number"
                    name="quantity"
                    className="form-control admin-inventory-input"
                    value={form.quantity}
                    onChange={handleChange}
                    min="0"
                    required
                  />
                </div>

                <div className="col-md-2">
                  <label className="admin-inventory-label-text mb-2">
                    Unit
                  </label>

                  <input
                    type="text"
                    name="unit"
                    className="form-control admin-inventory-input"
                    value={form.unit}
                    onChange={handleChange}
                    placeholder="kg"
                    required
                  />
                </div>

                <div className="col-md-2">
                  <label className="admin-inventory-label-text mb-2">
                    Minimum Stock
                  </label>

                  <input
                    type="number"
                    name="minimumStock"
                    className="form-control admin-inventory-input"
                    value={form.minimumStock}
                    onChange={handleChange}
                    min="0"
                    required
                  />
                </div>

                <div className="col-md-2 d-flex align-items-end">
                  <button
                    type="submit"
                    className="admin-inventory-primary-btn w-100"
                  >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Item
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="admin-inventory-card">
          <div className="admin-inventory-card-body">
            <h5 className="admin-inventory-section-title mb-4">
              <i className="bi bi-clipboard-data me-2"></i>
              Inventory Items
            </h5>

            <div className="table-responsive">
              <table className="table admin-inventory-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Quantity</th>
                    <th>Unit</th>
                    <th>Minimum Stock</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {inventory.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center">
                        <div className="admin-inventory-empty">
                          No inventory items found.
                        </div>
                      </td>
                    </tr>
                  ) : (
                    inventory.map((item) => {
                      const lowStock = item.quantity <= item.minimumStock;

                      return (
                        <tr key={item._id}>
                          <td className="admin-inventory-item-name">
                            {item.itemName}
                          </td>

                          <td>
                            {editingId === item._id ? (
                              <input
                                type="number"
                                name="quantity"
                                className="admin-inventory-edit-input"
                                value={editForm.quantity}
                                onChange={handleEditChange}
                                min="0"
                              />
                            ) : (
                              <span className="admin-inventory-quantity">
                                {item.quantity}
                              </span>
                            )}
                          </td>

                          <td className="admin-inventory-unit">{item.unit}</td>

                          <td>
                            {editingId === item._id ? (
                              <input
                                type="number"
                                name="minimumStock"
                                className="admin-inventory-edit-input"
                                value={editForm.minimumStock}
                                onChange={handleEditChange}
                                min="0"
                              />
                            ) : (
                              <span className="admin-inventory-minimum">
                                {item.minimumStock}
                              </span>
                            )}
                          </td>

                          <td>
                            {lowStock ? (
                              <span className="admin-inventory-status admin-inventory-low">
                                <i className="bi bi-exclamation-triangle me-1"></i>
                                Low Stock
                              </span>
                            ) : (
                              <span className="admin-inventory-status admin-inventory-stock">
                                <i className="bi bi-check-circle me-1"></i>
                                In Stock
                              </span>
                            )}
                          </td>

                          <td>
                            {editingId === item._id ? (
                              <>
                                <button
                                  className="admin-inventory-save-btn me-2"
                                  onClick={() => handleUpdate(item._id)}
                                >
                                  <i className="bi bi-check-lg me-1"></i>
                                  Save
                                </button>

                                <button
                                  className="admin-inventory-cancel-btn"
                                  onClick={cancelEdit}
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <button
                                className="admin-inventory-edit-btn"
                                onClick={() => startEdit(item)}
                              >
                                <i className="bi bi-pencil me-1"></i>
                                Edit
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminInventory;
