import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      {/* HERO LUXURY SECTION */}
      <section className="home-hero">
        <div className="hero-overlay">
          <div className="container text-white hero-content">
            <h1 className="hero-title">PERFUME SOCIETY</h1>
            <p className="hero-subtitle">
              Luxury Fragrances Crafted for Elegance
            </p>

            {/* SHOP BUTTON → /shop */}
            <Link to="/shop" className="hero-btn">
              Shop Luxury Collection
            </Link>
          </div>
        </div>
      </section>

      {/* PREMIUM PERFUME COLLECTION */}
      <section className="premium-section">
        <h2 className="section-title">Luxury Perfume Collection</h2>

        <div className="card-container">
          <div className="premium-card">
            <img
              src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539"
              alt="Floral Perfume"
            />
            <h4 className="perfume-title">Floral Essence</h4>
            <p>Elegant floral notes for timeless beauty.</p>
          </div>

          <div className="premium-card">
            <img
              src="https://images.unsplash.com/photo-1523293182086-7651a899d37f"
              alt="Woody Perfume"
            />
            <h4 className="perfume-title">Woody Luxury</h4>
            <p>Deep and warm masculine fragrance.</p>
          </div>

          <div className="premium-card">
            <img
              src="https://similarpng.com/wp-content/uploads/2024/01/pink-perfume-bottle-on-transparent-background-png.png"
              alt="Pink Perfume"
            />
            <h4 className="perfume-title">Pink Signature</h4>
            <p>Our best-selling feminine signature scent.</p>
          </div>
        </div>
      </section>

      {/* REGISTER SECTION */}
      <section className="register-section">
        <h2>Join Our Luxury Members Club</h2>

        {/* REGISTER BUTTON → /register */}
        <Link to="/register" className="register-btn">
          Register Now
        </Link>
      </section>

    </div>
  );
}

export default Home;
