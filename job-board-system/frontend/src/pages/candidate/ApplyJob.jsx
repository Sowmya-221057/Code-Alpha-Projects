import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import "../../css/apply-job.css";

function ApplyJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      await axios.post(
        "http://localhost:5000/api/applications",
        {
          jobId: id,
          coverLetter,
        },
        {
          withCredentials: true,
        },
      );

      setMessage("Application submitted successfully!");

      setTimeout(() => {
        navigate("/candidate/applications");
      }, 1500);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to submit application.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="apply-job-page">
      <div className="container">
        <div className="apply-job-card">
          <div className="apply-job-header">
            <h1>Apply for Job</h1>
            <p>Submit your application for this opportunity.</p>
          </div>

          {message && <div className="success-message">{message}</div>}

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="coverLetter">Cover Letter</label>

              <textarea
                id="coverLetter"
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Tell the employer why you are a good fit for this job..."
                rows="8"
              />
            </div>

            <button
              type="submit"
              className="apply-submit-button"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default ApplyJob;
