import { Link } from "react-router-dom";
import "../css/home.css";

function Home() {
  return (
    <main className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <p className="hero-tag">FIND YOUR FUTURE</p>

            <h1>
              Find a job that
              <span> fits your future.</span>
            </h1>

            <p className="hero-description">
              Discover opportunities, connect with employers, and take the next
              step toward your career.
            </p>

            <div className="hero-buttons">
              <Link to="/jobs" className="btn btn-primary">
                Explore Jobs
              </Link>

              <Link to="/register" className="btn btn-secondary">
                Create Account
              </Link>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-icon">💼</div>
            <h3>Start your career journey</h3>
            <p>Find opportunities that match your skills and goals.</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div className="section-heading">
            <p>WHY JOBBOARD?</p>
            <h2>Everything you need to find your next opportunity</h2>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔎</div>
              <h3>Find Jobs</h3>
              <p>
                Search and filter jobs based on your skills, location, and
                preferred job type.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📄</div>
              <h3>Build Your Profile</h3>
              <p>
                Upload your resume and apply for jobs that match your career
                goals.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Track Applications</h3>
              <p>
                Keep track of your applications and receive updates from
                employers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container cta-content">
          <h2>Ready to take the next step?</h2>
          <p>Create your account and start exploring opportunities today.</p>

          <Link to="/register" className="btn btn-primary">
            Get Started
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
