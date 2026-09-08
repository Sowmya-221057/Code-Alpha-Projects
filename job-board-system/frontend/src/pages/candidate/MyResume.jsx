import { useState } from "react";
import axios from "axios";

import "../../css/resume.css";

function MyResume() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setError("Please select a resume file.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);
      setMessage("");
      setError("");

      const response = await axios.post(
        "http://localhost:5000/api/resumes",
        formData,
        {
          withCredentials: true,
        },
      );

      setMessage(response.data.message || "Resume uploaded successfully!");

      setFile(null);
      e.target.reset();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to upload resume.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="resume-page">
      <div className="container">
        <section className="resume-card">
          <div className="resume-header">
            <p className="dashboard-label">CANDIDATE</p>

            <h1>My Resume</h1>

            <p>Upload your resume to apply for jobs on JobBoard.</p>
          </div>

          {message && <div className="success-message">{message}</div>}

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="resume-upload-box">
              <label htmlFor="resume">Select Resume</label>

              <input
                id="resume"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
              />

              <p>Accepted formats: PDF, DOC, DOCX</p>

              <p>Maximum file size: 5 MB</p>
            </div>

            {file && (
              <div className="selected-file">
                Selected: <strong>{file.name}</strong>
              </div>
            )}

            <button
              type="submit"
              className="resume-upload-button"
              disabled={loading}
            >
              {loading ? "Uploading..." : "Upload Resume"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default MyResume;
