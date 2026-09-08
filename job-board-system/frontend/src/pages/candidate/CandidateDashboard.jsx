import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../css/dashboard.css";

function CandidateDashboard() {
  const { user } = useAuth();

  return (
    <main className="dashboard-page">
      <div className="container">
        {/* Welcome */}
        <section className="dashboard-header">
          <p className="dashboard-label">CANDIDATE DASHBOARD</p>

          <h1>Welcome, {user?.name || "Candidate"} 👋</h1>

          <p>
            Manage your job search, resume, applications, and notifications.
          </p>
        </section>

        {/* Dashboard Cards */}
        <section className="dashboard-grid">
          <Link to="/jobs" className="dashboard-card">
            <div className="dashboard-icon">🔎</div>

            <h2>Find Jobs</h2>

            <p>
              Search for jobs and discover opportunities that match your skills.
            </p>

            <span>Explore Jobs →</span>
          </Link>

          <Link to="/candidate/resume" className="dashboard-card">
            <div className="dashboard-icon">📄</div>

            <h2>My Resume</h2>

            <p>Upload and manage your resume for job applications.</p>

            <span>Manage Resume →</span>
          </Link>

          <Link to="/candidate/applications" className="dashboard-card">
            <div className="dashboard-icon">📋</div>

            <h2>My Applications</h2>

            <p>View your applications and track their current status.</p>

            <span>View Applications →</span>
          </Link>

          <Link to="/candidate/notifications" className="dashboard-card">
            <div className="dashboard-icon">🔔</div>

            <h2>Notifications</h2>

            <p>Check updates from employers about your applications.</p>

            <span>View Notifications →</span>
          </Link>
        </section>

        {/* Quick Action */}
        <section className="dashboard-action">
          <div>
            <h2>Ready to find your next opportunity?</h2>

            <p>Explore available jobs and start applying today.</p>
          </div>

          <Link to="/jobs" className="btn btn-primary">
            Browse Jobs
          </Link>
        </section>
      </div>
    </main>
  );
}

export default CandidateDashboard;
