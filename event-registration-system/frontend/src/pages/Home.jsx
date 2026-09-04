import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={pageStyle}>
      <div style={heroStyle}>
        <h1 style={titleStyle}>Welcome to EventHub</h1>

        <p style={subtitleStyle}>
          Discover exciting events, register easily, and manage your event
          experience in one place.
        </p>

        <button onClick={() => navigate("/events")} style={buttonStyle}>
          Explore Events
        </button>
      </div>

      <div style={featuresStyle}>
        <div style={featureCardStyle}>
          <h2>🎟️ Discover Events</h2>
          <p>
            Find conferences, workshops, seminars, and other exciting events.
          </p>
        </div>

        <div style={featureCardStyle}>
          <h2>📝 Easy Registration</h2>
          <p>
            Register for events quickly and keep track of all your
            registrations.
          </p>
        </div>

        <div style={featureCardStyle}>
          <h2>📊 Manage Events</h2>
          <p>
            Organizers can create, update, and manage their events and
            registrations.
          </p>
        </div>
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "calc(100vh - 58px)",
  background: "#f4f6fb",
  padding: "60px 20px",
};

const heroStyle = {
  maxWidth: "850px",
  margin: "0 auto",
  textAlign: "center",
  padding: "60px 20px",
};

const titleStyle = {
  fontSize: "46px",
  margin: "0 0 20px",
  color: "#171717",
};

const subtitleStyle = {
  maxWidth: "650px",
  margin: "0 auto 30px",
  color: "#666",
  fontSize: "18px",
  lineHeight: "1.7",
};

const buttonStyle = {
  padding: "14px 30px",
  border: "none",
  borderRadius: "8px",
  background: "#4f46e5",
  color: "white",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
};

const featuresStyle = {
  maxWidth: "1000px",
  margin: "20px auto",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px",
};

const featureCardStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
};

export default Home;
