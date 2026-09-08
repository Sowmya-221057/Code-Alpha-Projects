import { useEffect, useState } from "react";
import axios from "axios";

import "../../css/my-jobs.css";

function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/jobs/employer/my-jobs",
        {
          withCredentials: true,
        },
      );

      setJobs(response.data.jobs);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load your jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleClose = async (id) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/jobs/${id}/close`,
        {},
        {
          withCredentials: true,
        },
      );

      fetchJobs();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to close job.");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job?",
    );

    if (!confirmed) {
      return;
    }

    try {
      await axios.delete(`http://localhost:5000/api/jobs/${id}`, {
        withCredentials: true,
      });

      fetchJobs();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to delete job.");
    }
  };

  return (
    <main className="my-jobs-page">
      <div className="container">
        <section className="my-jobs-header">
          <p className="dashboard-label">EMPLOYER</p>

          <h1>My Jobs</h1>

          <p>Manage the jobs you have posted.</p>
        </section>

        {loading && <p className="my-jobs-message">Loading your jobs...</p>}

        {error && <div className="error-message">{error}</div>}

        {!loading && !error && jobs.length === 0 && (
          <div className="my-jobs-empty">
            <h2>No jobs posted yet</h2>

            <p>Post your first job to start receiving applications.</p>
          </div>
        )}

        {!loading && jobs.length > 0 && (
          <section className="my-jobs-list">
            {jobs.map((job) => (
              <div className="my-job-card" key={job._id}>
                <div className="my-job-info">
                  <div className="my-job-title">
                    <h2>{job.title}</h2>

                    <span
                      className={`job-status ${
                        job.status === "open" ? "status-open" : "status-closed"
                      }`}
                    >
                      {job.status}
                    </span>
                  </div>

                  <p className="my-job-company">{job.companyName}</p>

                  <div className="my-job-details">
                    <span>📍 {job.location}</span>

                    <span>💼 {job.jobType}</span>

                    {job.salary && <span>💰 {job.salary}</span>}
                  </div>
                </div>

                <div className="my-job-actions">
                  {job.status === "open" && (
                    <button
                      className="close-job-button"
                      onClick={() => handleClose(job._id)}
                    >
                      Close Job
                    </button>
                  )}

                  <button
                    className="delete-job-button"
                    onClick={() => handleDelete(job._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

export default MyJobs;
