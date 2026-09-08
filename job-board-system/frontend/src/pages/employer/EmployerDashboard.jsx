import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import "../../css/dashboard.css";

function EmployerDashboard() {
  const { user } = useAuth();

  return (
    <main className="dashboard-page">
      <div className="container">
        <section className="dashboard-header">
          <p className="dashboard-label">EMPLOYER DASHBOARD</p>

          <h1>Welcome, {user?.name || "Employer"} 👋</h1>

          <p>
            Manage your job postings, applications, and notifications from one
            place.
          </p>
        </section>

        <section className="dashboard-grid">
          <Link to="/employer/post-job" className="dashboard-card">
            <div className="dashboard-card-icon">➕</div>

            <h2>Post a Job</h2>

            <p>
              Create a new job opportunity and attract qualified candidates.
            </p>
          </Link>

          <Link to="/employer/jobs" className="dashboard-card">
            <div className="dashboard-card-icon">📋</div>

            <h2>My Jobs</h2>

            <p>View and manage all the jobs you have posted.</p>
          </Link>

          <Link to="/employer/applications" className="dashboard-card">
            <div className="dashboard-card-icon">👥</div>

            <h2>Applications</h2>

            <p>Review candidates and manage their applications.</p>
          </Link>

          <Link to="/employer/notifications" className="dashboard-card">
            <div className="dashboard-card-icon">🔔</div>

            <h2>Notifications</h2>

            <p>Check notifications about new applications and updates.</p>
          </Link>
        </section>

        <section className="dashboard-action">
          <h2>Ready to find your next candidate?</h2>

          <p>Post a job and start receiving applications from candidates.</p>

          <Link to="/employer/post-job" className="dashboard-button">
            Post a Job
          </Link>
        </section>
      </div>
    </main>
  );
}

export default EmployerDashboard;
