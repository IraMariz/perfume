import './About.css';

function About() {
  return (
    <section className="about-section">
      <div className="container">
        <div className="row align-items-center min-vh-75">

          {/* LEFT CONTENT */}
          <div className="col-md-6 text-white">
            <h2 className="fw-bold mb-4 luxury-heading">
              About Our Luxury Perfume Collection
            </h2>

            <p className="luxury-paragraph mb-3">
              Perfume Society presents an exclusive collection of luxury
              fragrances crafted with precision, elegance, and timeless appeal.
              Each scent is designed to express individuality and sophistication.
            </p>

            <p className="luxury-paragraph mb-4">
              From floral and fresh notes to deep woody and oriental blends,
              our perfumes are created using premium ingredients and modern
              fragrance technology to ensure long-lasting elegance.
            </p>

            <ul className="about-list luxury-list">
              <li>Premium Imported Ingredients</li>
              <li>Elegant & Long-Lasting Fragrance</li>
              <li>Luxury Packaging Design</li>
              <li>Worldwide Shipping Available</li>
            </ul>
          </div>

          {/* RIGHT LUXURY CARD */}
          <div className="col-md-6 mt-5 mt-md-0">
            <div className="about-card luxury-card">
              <h4 className="mb-3 luxury-subheading">Why Choose Our Perfume?</h4>
              <p className="luxury-paragraph">
                We craft each fragrance with a blend of artistry and science,
                ensuring premium quality, authenticity, and a luxurious scent
                experience for every customer.
              </p>

              <p><strong>Product Type:</strong> Luxury Perfume & Fragrance</p>
              <p><strong>Technology:</strong> ReactJS & Modern Web UI</p>
              <p><strong>Availability:</strong> 24/7 Luxury Online Boutique</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
