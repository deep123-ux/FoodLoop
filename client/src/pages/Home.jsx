
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-container">
      <nav className="home-navbar">
        <h2>FoodLoop</h2>

        <div>
          <Link to="/login">Login</Link>
          {' | '}
          <Link to="/register">Register</Link>
        </div>
      </nav>

      <section className="home-hero">
        <h1>Good Food. Less Waste. Better Tomorrow.</h1>

        <p>
          FoodLoop connects food donors, NGOs and volunteers
          to rescue surplus food and deliver it to people in need.
        </p>

        <Link to="/register">
          <button>Join FoodLoop</button>
        </Link>
      </section>

      <section className="home-features">
        <h2>How FoodLoop Works</h2>

        <div>
          <h3>1. Donate Food</h3>
          <p>Restaurants and organizations share surplus food.</p>
        </div>

        <div>
          <h3>2. NGOs Claim Donations</h3>
          <p>NGOs discover available food and coordinate collection.</p>
        </div>

        <div>
          <h3>3. Volunteers Deliver</h3>
          <p>Volunteers collect and deliver food to people in need.</p>
        </div>
      </section>

      <footer>
        <p>FoodLoop © 2026 | Reducing Food Waste, Feeding Communities</p>
      </footer>
    </div>
  );
}

export default Home;
