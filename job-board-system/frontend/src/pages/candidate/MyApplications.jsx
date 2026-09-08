import { useEffect, useState } from "react";
import axios from "axios";

import "../../css/applications.css";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchApplications = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/applications/my",
        {
          withCredentials: true,
        },
      );

      setApplications(response.data.applications);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load applications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <main className="applications-page">
      <div className="container">
        <section className="applications-header">
          <p className="dashboard-label">CANDIDATE</p>

          <h1>My Applications</h1>

          <p>
            Track the jobs you have applied for and check your application
            status.
          </p>
        </section>

        {loading && (
          <p className="applications-message">Loading applications...</p>
        )}

        {error && <div className="error-message">{error}</div>}

        {!loading && !error && applications.length === 0 && (
          <div className="applications-empty">
            <h2>No applications yet</h2>

            <p>You havent applied for any jobs yet.</p>
          </div>
        )}

        {!loading && !error && applications.length > 0 && (
          <section className="applications-list">
            {applications.map((application) => (
              <div className="application-card" key={application._id}>
                <div className="application-info">
                  <h2>{application.job?.title}</h2>

                  <p className="application-company">
                    {application.job?.companyName}
                  </p>

                  <div className="application-details">
                    <span>📍 {application.job?.location}</span>

                    <span>💼 {application.job?.jobType}</span>

                    <span>
                      📅 Applied{" "}
                      {new Date(application.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="application-status">
                  <span
                    className={`status-badge status-${application.status.toLowerCase()}`}
                  >
                    {application.status}
                  </span>
                </div>
              </div>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

export default MyApplications;
