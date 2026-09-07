import "./Home.css";
function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="home-hero">
        <div className="container py-5">
          <div className="row align-items-center min-vh-75">
            <div className="col-lg-7">
              <span className="home-badge">
                <i className="bi bi-stars me-2"></i>
                Welcome to FoodHub
              </span>

              <h1 className="home-title mt-4">
                Delicious food,
                <br />
                <span>unforgettable moments.</span>
              </h1>

              <p className="home-description mt-4">
                Explore our menu, reserve your table, and enjoy a seamless
                dining experience with FoodHub.
              </p>

              <div className="mt-4">
                <a href="/menu" className="btn home-primary-btn btn-lg me-2">
                  <i className="bi bi-menu-button-wide me-2"></i>
                  Explore Menu
                </a>

                <a href="/reservations" className="btn home-outline-btn btn-lg">
                  <i className="bi bi-calendar-check me-2"></i>
                  Reserve Table
                </a>
              </div>
            </div>

            <div className="col-lg-5 text-center mt-5 mt-lg-0">
              <div className="food-visual">
                <div className="food-circle">🍽️</div>

                <div className="food-decoration food-decoration-one">✦</div>

                <div className="food-decoration food-decoration-two">✦</div>
              </div>

              <h3 className="home-visual-title mt-4">Great food starts here</h3>

              <p className="home-visual-text">
                Fresh ingredients. Great taste. Happy customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="home-features py-5">
        <div className="container py-4">
          <div className="text-center mb-5">
            <span className="section-label">OUR SERVICES</span>

            <h2 className="section-title mt-2">Everything you need</h2>

            <p className="section-description">
              Manage your restaurant experience in one place.
            </p>
          </div>

          <div className="row g-4">
            {/* Menu */}
            <div className="col-md-4">
              <div className="feature-card h-100">
                <div className="feature-icon">
                  <i className="bi bi-menu-button-wide"></i>
                </div>

                <h4 className="feature-title">Explore Menu</h4>

                <p className="feature-text">
                  Browse delicious dishes, explore different categories, and
                  check their prices.
                </p>
              </div>
            </div>

            {/* Reservation */}
            <div className="col-md-4">
              <div className="feature-card h-100">
                <div className="feature-icon">
                  <i className="bi bi-calendar-check"></i>
                </div>

                <h4 className="feature-title">Reserve a Table</h4>

                <p className="feature-text">
                  Check table availability and make your reservation easily.
                </p>
              </div>
            </div>

            {/* Orders */}
            <div className="col-md-4">
              <div className="feature-card h-100">
                <div className="feature-icon">
                  <i className="bi bi-receipt"></i>
                </div>

                <h4 className="feature-title">Track Orders</h4>

                <p className="feature-text">
                  Place your orders and keep track of their status from one
                  place.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
