import "../css/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <h2>
            Job<span>Board</span>
          </h2>
          <p>
            Connecting talented people with meaningful career opportunities.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h3>Platform</h3>
            <a href="/jobs">Find Jobs</a>
            <a href="/register">Create Account</a>
          </div>

          <div>
            <h3>For Employers</h3>
            <a href="/register">Post a Job</a>
            <a href="/login">Employer Login</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 JobBoard. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
