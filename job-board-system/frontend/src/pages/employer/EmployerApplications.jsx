import { useEffect, useState } from "react";
import axios from "axios";

import "../../css/applications.css";

function EmployerApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchApplications = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/applications/employer",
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

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/applications/${id}/status`,
        { status },
        { withCredentials: true },
      );

      fetchApplications();
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to update application status.",
      );
    }
  };

  return (
    <main className="applications-page">
      <div className="container">
        <section className="applications-header">
          <p className="dashboard-label">EMPLOYER</p>

          <h1>Applications</h1>

          <p>Review candidates and manage their application status.</p>
        </section>

        {loading && (
          <p className="applications-message">Loading applications...</p>
        )}

        {error && <div className="error-message">{error}</div>}

        {!loading && !error && applications.length === 0 && (
          <div className="applications-empty">
            <h2>No applications yet</h2>
            <p>Applications for your jobs will appear here.</p>
          </div>
        )}

        {!loading && applications.length > 0 && (
          <section className="applications-list">
            {applications.map((application) => (
              <div className="application-card" key={application._id}>
                <div className="application-info">
                  <h2>{application.job?.title}</h2>

                  <p className="application-company">
                    Candidate: {application.candidate?.name}
                  </p>

                  <div className="application-details">
                    <span>📧 {application.candidate?.email}</span>

                    <span>
                      📅 Applied{" "}
                      {new Date(application.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  {application.coverLetter && (
                    <p className="cover-letter">
                      <strong>Cover Letter:</strong> {application.coverLetter}
                    </p>
                  )}
                </div>

                <div className="application-status">
                  <span
                    className={`status-badge status-${application.status.toLowerCase()}`}
                  >
                    {application.status}
                  </span>

                  <select
                    value={application.status}
                    onChange={(e) =>
                      updateStatus(application._id, e.target.value)
                    }
                  >
                    <option value="Applied">Applied</option>

                    <option value="Shortlisted">Shortlisted</option>

                    <option value="Interview">Interview</option>

                    <option value="Selected">Selected</option>

                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

export default EmployerApplications;
