import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./Reservations.css";
function Reservations() {
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState("");
  const [reservations, setReservations] = useState([]);

  const [loadingTables, setLoadingTables] = useState(false);
  const [loadingReservations, setLoadingReservations] = useState(true);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Get available tables
  const getAvailableTables = async () => {
    if (!date) {
      setError("Please select a reservation date.");
      return;
    }

    try {
      setLoadingTables(true);
      setError("");
      setTables([]);
      setSelectedTable("");

      const response = await api.get("/tables/available", {
        params: {
          date: date,
        },
      });

      setTables(response.data.tables || []);
    } catch (error) {
      setTables([]);

      if (error.response?.status === 401) {
        setError("Please login first to check available tables.");
      } else {
        setError(
          error.response?.data?.message || "Unable to load available tables.",
        );
      }
    } finally {
      setLoadingTables(false);
    }
  };

  // Get user's reservations
  const getMyReservations = async () => {
    try {
      setLoadingReservations(true);

      const response = await api.get("/reservations/my");

      setReservations(response.data.reservations || []);
    } catch (error) {
      if (error.response?.status === 401) {
        setReservations([]);
      } else {
        setError(
          error.response?.data?.message || "Unable to load reservations.",
        );
      }
    } finally {
      setLoadingReservations(false);
    }
  };

  // Load reservations when page opens
  useEffect(() => {
    const loadReservations = async () => {
      await getMyReservations();
    };

    loadReservations();
  }, []);

  // Create reservation
  const handleReservation = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!date || !guests || !selectedTable) {
      setError("Please select date, guests, and a table.");
      return;
    }

    try {
      await api.post("/reservations", {
        table: selectedTable,
        reservationDate: date,
        guests: Number(guests),
      });

      setMessage("Table reserved successfully!");

      setDate("");
      setGuests("");
      setTables([]);
      setSelectedTable("");

      await getMyReservations();
    } catch (error) {
      if (error.response?.status === 401) {
        setError("Please login first to make a reservation.");
      } else {
        setError(
          error.response?.data?.message || "Unable to create reservation.",
        );
      }
    }
  };

  // Cancel reservation
  const handleCancel = async (reservationId) => {
    try {
      setMessage("");
      setError("");

      await api.delete(`/reservations/${reservationId}`);

      setMessage("Reservation cancelled successfully.");

      await getMyReservations();

      if (date) {
        await getAvailableTables();
      }
    } catch (error) {
      if (error.response?.status === 401) {
        setError("Please login first.");
      } else {
        setError(
          error.response?.data?.message || "Unable to cancel reservation.",
        );
      }
    }
  };

  return (
    <div className="reservations-page">
      <div className="container">
        {/* Page Header */}
        <div className="text-center mb-5">
          <span className="reservations-label">Reservations</span>

          <h1 className="reservations-heading mt-2">Reserve Your Table</h1>

          <p className="reservations-subheading">
            Choose your date, number of guests, and available table.
          </p>
        </div>

        {/* Messages */}
        {message && (
          <div className="reservations-success mb-4">
            <i className="bi bi-check-circle me-2"></i>
            {message}
          </div>
        )}

        {error && (
          <div className="reservations-error mb-4">
            <i className="bi bi-exclamation-circle me-2"></i>
            {error}
          </div>
        )}

        <div className="row g-4">
          {/* Reservation Form */}
          <div className="col-lg-5">
            <div className="reservation-card">
              <div className="reservation-card-body">
                <h4 className="reservation-section-title mb-4">
                  <i className="bi bi-calendar-check me-2"></i>
                  Make a Reservation
                </h4>

                <form onSubmit={handleReservation}>
                  {/* Date */}
                  <div className="mb-3">
                    <label className="form-label reservation-label">
                      Reservation Date & Time
                    </label>

                    <input
                      type="datetime-local"
                      className="form-control reservation-input"
                      value={date}
                      onChange={(event) => setDate(event.target.value)}
                    />
                  </div>

                  {/* Guests */}
                  <div className="mb-3">
                    <label className="form-label reservation-label">
                      Number of Guests
                    </label>

                    <input
                      type="number"
                      className="form-control reservation-input"
                      min="1"
                      value={guests}
                      onChange={(event) => setGuests(event.target.value)}
                      placeholder="Enter number of guests"
                    />
                  </div>

                  {/* Find Tables */}
                  <button
                    type="button"
                    className="reservation-outline-btn w-100 mb-4"
                    onClick={getAvailableTables}
                    disabled={loadingTables}
                  >
                    {loadingTables ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                        ></span>
                        Checking Tables...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-search me-2"></i>
                        Find Available Tables
                      </>
                    )}
                  </button>

                  {/* Available Tables */}
                  {tables.length > 0 && (
                    <div className="mb-4">
                      <label className="form-label reservation-label">
                        Select Table
                      </label>

                      <select
                        className="form-select reservation-input"
                        value={selectedTable}
                        onChange={(event) =>
                          setSelectedTable(event.target.value)
                        }
                      >
                        <option value="">Select a table</option>

                        {tables.map((table) => (
                          <option key={table._id} value={table._id}>
                            Table {table.tableNumber} - Capacity:{" "}
                            {table.capacity}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* No Tables */}
                  {!loadingTables && date && tables.length === 0 && (
                    <div className="reservation-info mb-4">
                      <i className="bi bi-info-circle me-2"></i>
                      No available tables found for this date.
                    </div>
                  )}

                  {/* Reserve Button */}
                  <button
                    type="submit"
                    className="reservation-btn w-100"
                    disabled={!selectedTable}
                  >
                    <i className="bi bi-check2-circle me-2"></i>
                    Reserve Table
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* My Reservations */}
          <div className="col-lg-7">
            <div className="reservation-card">
              <div className="reservation-card-body">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="reservation-section-title mb-0">
                    <i className="bi bi-list-check me-2"></i>
                    My Reservations
                  </h4>

                  <span className="reservation-count">
                    {reservations.length}
                  </span>
                </div>

                {/* Loading */}
                {loadingReservations && (
                  <div className="text-center py-5">
                    <div
                      className="spinner-border reservation-spinner"
                      role="status"
                    ></div>

                    <p className="reservation-muted mt-3 mb-0">
                      Loading reservations...
                    </p>
                  </div>
                )}

                {/* No Reservations */}
                {!loadingReservations && reservations.length === 0 && (
                  <div className="reservation-empty text-center py-5">
                    <i className="bi bi-calendar-x reservation-empty-icon"></i>

                    <h5 className="mt-3">No reservations yet</h5>

                    <p className="reservation-muted">
                      Your reservations will appear here.
                    </p>
                  </div>
                )}

                {/* Reservation List */}
                {!loadingReservations && reservations.length > 0 && (
                  <div className="d-flex flex-column gap-3">
                    {reservations.map((reservation) => (
                      <div className="reservation-item" key={reservation._id}>
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <h5 className="reservation-item-title mb-2">
                              Table {reservation.table?.tableNumber || "N/A"}
                            </h5>

                            <p className="reservation-detail mb-1">
                              <i className="bi bi-calendar3 me-2"></i>

                              {reservation.reservationDate
                                ? new Date(
                                    reservation.reservationDate,
                                  ).toLocaleString()
                                : "Date unavailable"}
                            </p>

                            <p className="reservation-detail mb-1">
                              <i className="bi bi-people me-2"></i>
                              {reservation.guests} guest
                              {reservation.guests !== 1 ? "s" : ""}
                            </p>

                            <p className="reservation-detail mb-0">
                              <i className="bi bi-grid-3x3-gap me-2"></i>
                              Capacity: {reservation.table?.capacity || "N/A"}
                            </p>
                          </div>

                          <div className="text-end">
                            {reservation.status === "confirmed" ? (
                              <span className="reservation-confirmed mb-3">
                                Confirmed
                              </span>
                            ) : (
                              <span className="reservation-cancelled mb-3">
                                Cancelled
                              </span>
                            )}

                            {reservation.status === "confirmed" && (
                              <button
                                className="reservation-cancel-btn d-block"
                                onClick={() => handleCancel(reservation._id)}
                              >
                                <i className="bi bi-x-circle me-1"></i>
                                Cancel
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Login Message */}
        <div className="text-center mt-5">
          <p className="reservation-muted">Need an account?</p>

          <Link to="/login" className="reservation-login-btn">
            <i className="bi bi-box-arrow-in-right me-2"></i>
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
export default Reservations;
