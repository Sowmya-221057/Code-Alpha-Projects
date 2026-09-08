import { useEffect, useState } from "react";
import axios from "axios";
import JobCard from "../components/JobCard";

import "../css/jobs.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("http://localhost:5000/api/jobs", {
        params: {
          search,
          location,
          jobType,
        },
      });

      setJobs(response.data.jobs);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  const handleClear = () => {
    setSearch("");
    setLocation("");
    setJobType("");

    // Fetch all jobs again
    setTimeout(() => {
      fetchJobs();
    }, 0);
  };

  return (
    <main className="jobs-page">
      <div className="container">
        {/* Header */}
        <section className="jobs-header">
          <h1>Find Your Next Job</h1>

          <p>
            Explore available opportunities and find a job that matches your
            skills.
          </p>
        </section>

        {/* Search and Filters */}
        <form className="job-search" onSubmit={handleSearch}>
          <div className="search-field">
            <label>Search</label>

            <input
              type="text"
              placeholder="Job title or skill"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="search-field">
            <label>Location</label>

            <input
              type="text"
              placeholder="e.g. Hyderabad"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="search-field">
            <label>Job Type</label>

            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
            >
              <option value="">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
              <option value="Remote">Remote</option>
            </select>
          </div>

          <button type="submit" className="search-button">
            Search Jobs
          </button>

          <button type="button" className="clear-button" onClick={handleClear}>
            Clear
          </button>
        </form>

        {/* Loading */}
        {loading && <p className="jobs-message">Loading jobs...</p>}

        {/* Error */}
        {error && <div className="error-message">{error}</div>}

        {/* No jobs */}
        {!loading && !error && jobs.length === 0 && (
          <p className="jobs-message">No jobs found.</p>
        )}

        {/* Jobs */}
        {!loading && !error && jobs.length > 0 && (
          <section className="jobs-grid">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

export default Jobs;
