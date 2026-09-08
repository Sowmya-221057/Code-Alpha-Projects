import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "../../css/post-job.css";

function PostJob() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    companyName: "",
    description: "",
    location: "",
    jobType: "Full-time",
    salary: "",
    skills: "",
    experience: "",
    deadline: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      await axios.post(
        "http://localhost:5000/api/jobs",
        {
          ...formData,
          skills: formData.skills
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),
        },
        {
          withCredentials: true,
        },
      );

      setMessage("Job posted successfully!");

      setTimeout(() => {
        navigate("/employer/jobs");
      }, 1200);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to post job.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="post-job-page">
      <div className="container">
        <div className="post-job-card">
          <div className="post-job-header">
            <p className="dashboard-label">EMPLOYER</p>

            <h1>Post a Job</h1>

            <p>Create a new job opportunity and find the right candidate.</p>
          </div>

          {message && <div className="success-message">{message}</div>}

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Job Title</label>

                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Software Engineer"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Company Name</label>

                <input
                  type="text"
                  name="companyName"
                  placeholder="e.g. ABC Technologies"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Job Description</label>

              <textarea
                name="description"
                rows="7"
                placeholder="Describe the job responsibilities and requirements..."
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Location</label>

                <input
                  type="text"
                  name="location"
                  placeholder="e.g. Hyderabad"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Job Type</label>

                <select
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                  required
                >
                  <option value="Full-time">Full-time</option>

                  <option value="Part-time">Part-time</option>

                  <option value="Internship">Internship</option>

                  <option value="Contract">Contract</option>

                  <option value="Remote">Remote</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Salary</label>

                <input
                  type="text"
                  name="salary"
                  placeholder="e.g. ₹6-10 LPA"
                  value={formData.salary}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Experience</label>

                <input
                  type="text"
                  name="experience"
                  placeholder="e.g. 0-2 years"
                  value={formData.experience}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Skills</label>

              <input
                type="text"
                name="skills"
                placeholder="React, Node.js, MongoDB"
                value={formData.skills}
                onChange={handleChange}
              />

              <small>Separate skills using commas.</small>
            </div>

            <div className="form-group">
              <label>Application Deadline</label>

              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="post-job-button"
              disabled={loading}
            >
              {loading ? "Posting..." : "Post Job"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default PostJob;
