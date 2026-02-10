import { useParams, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaEye, FaArrowLeft } from "react-icons/fa";

function CollectionView() {
  const { type } = useParams();
  const navigate = useNavigate();

  // Luxury perfume data
  const perfumes = [
    { id: 1, name: "Noir Élégance", price: 3499, category: "men" },
    { id: 2, name: "Golden Oud", price: 4999, category: "men" },
    { id: 3, name: "Rose Impériale", price: 3999, category: "women" },
    { id: 4, name: "Velvet Bloom", price: 4299, category: "women" },
  ];

  const filtered = perfumes.filter((p) => p.category === type);

  const cardStyle = {
    background: "linear-gradient(145deg, #0b0b0b, #1a1a1a)",
    padding: "28px",
    borderRadius: "20px",
    border: "1px solid gold",
    transition: "all 0.35s ease",
  };

  const hoverOn = (e) => {
    e.currentTarget.style.transform = "translateY(-10px)";
    e.currentTarget.style.boxShadow =
      "0 20px 40px rgba(255,215,0,0.45)";
  };

  const hoverOff = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "none";
  };

  const backButtonStyle = {
    borderColor: "gold",
    color: "gold",
    fontWeight: 600,
  };

  const buttonStyle = {
    width: "50%",
    fontWeight: 600,
  };

  return (
    <div className="container py-5 text-white">
      {/* BACK */}
      <button
        className="btn mb-4"
        style={backButtonStyle}
        onClick={() => navigate(-1)}
      >
        <FaArrowLeft className="me-2" />
        Back
      </button>

      <h2
        className="mb-5 text-center fw-bold text-capitalize"
        style={{ color: "gold" }}
      >
        {type === "men" ? "Men's Perfume Collection" : "Women's Perfume Collection"}
      </h2>

      <div className="row">
        {filtered.map((perfume) => (
          <div key={perfume.id} className="col-md-4 mb-4">
            <div
              style={cardStyle}
              onMouseEnter={hoverOn}
              onMouseLeave={hoverOff}
            >
              <h5 className="fw-bold">{perfume.name}</h5>
              <p className="fw-bold" style={{ color: "gold" }}>
                ₱{perfume.price.toLocaleString()}
              </p>

              <div className="d-flex gap-2 mt-3">
                <button className="btn btn-outline-light" style={buttonStyle}>
                  <FaEye className="me-2" />
                  View
                </button>

                <button className="btn btn-warning" style={buttonStyle}>
                  <FaShoppingCart className="me-2" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <p className="text-center mt-5">
            No perfumes available in this collection.
          </p>
        )}
      </div>
    </div>
  );
}

export default CollectionView;
