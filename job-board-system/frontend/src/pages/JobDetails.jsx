import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

import "../css/job-details.css";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/jobs/${id}`,
        );

        setJob(response.data.job);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load job details.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  if (loading) {
    return (
      <main className="job-details-page">
        <div className="container">
          <p>Loading job details...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="job-details-page">
        <div className="container">
          <div className="error-message">{error}</div>

          <Link to="/jobs" className="back-link">
            ← Back to Jobs
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="job-details-page">
      <div className="container">
        <Link to="/jobs" className="back-link">
          ← Back to Jobs
        </Link>

        <section className="job-details-card">
          {/* Header */}
          <div className="job-details-header">
            <div>
              <p className="job-details-company">{job.companyName}</p>

              <h1>{job.title}</h1>
            </div>

            <span className="job-details-type">{job.jobType}</span>
          </div>

          {/* Basic Information */}
          <div className="job-details-info">
            <div>
              <strong>📍 Location</strong>
              <span>{job.location}</span>
            </div>

            {job.salary && (
              <div>
                <strong>💰 Salary</strong>
                <span>{job.salary}</span>
              </div>
            )}

            {job.experience && (
              <div>
                <strong>💼 Experience</strong>
                <span>{job.experience}</span>
              </div>
            )}

            {job.deadline && (
              <div>
                <strong>📅 Deadline</strong>
                <span>{new Date(job.deadline).toLocaleDateString()}</span>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="job-details-section">
            <h2>Job Description</h2>

            <p>{job.description}</p>
          </div>

          {/* Skills */}
          {job.skills?.length > 0 && (
            <div className="job-details-section">
              <h2>Required Skills</h2>

              <div className="job-details-skills">
                {job.skills.map((skill, index) => (
                  <span key={index}>{skill}</span>
                ))}
              </div>
            </div>
          )}

          {/* Apply */}
          <div className="job-details-action">
            <Link to={`/jobs/${job._id}/apply`} className="apply-button">
              Apply for Job
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default JobDetails;
