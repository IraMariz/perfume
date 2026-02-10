import { FaVenus, FaMars, FaArrowLeft } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

function Collections() {
  const navigate = useNavigate();

  const cardStyle = {
    background: "linear-gradient(135deg, #000000, #1a1a1a, #2b2b2b)",
    borderRadius: "20px",
    padding: "35px",
    height: "100%",
    transition: "all 0.35s ease",
    cursor: "pointer",
    textDecoration: "none",
    color: "white",
    display: "block",
    textAlign: "center",
    border: "1px solid gold",
  };

  const iconStyle = {
    fontSize: "3rem",
    color: "gold",
    marginBottom: "18px",
  };

  const hoverOn = (e) => {
    e.currentTarget.style.transform = "translateY(-12px)";
    e.currentTarget.style.boxShadow =
      "0 25px 50px rgba(255,215,0,0.4)";
  };

  const hoverOff = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "none";
  };

  const backButtonStyle = {
    borderColor: "gold",
    color: "gold",
    fontWeight: 600,
    transition: "all 0.3s ease",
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

      <h2 className="mb-5 text-center fw-bold" style={{ color: "gold" }}>
        Luxury Perfume Collections
      </h2>

      <div className="row justify-content-center">
        {/* MEN */}
        <div className="col-md-4 mb-4">
          <Link
            to="/collections/men"
            style={cardStyle}
            onMouseEnter={hoverOn}
            onMouseLeave={hoverOff}
          >
            <FaMars style={iconStyle} />
            <h4 className="fw-bold" style={{ color: "gold" }}>
              For Him
            </h4>
            <p className="text-light">
              Deep, bold, and masculine fragrances crafted for confidence.
            </p>
          </Link>
        </div>

        {/* WOMEN */}
        <div className="col-md-4 mb-4">
          <Link
            to="/collections/women"
            style={cardStyle}
            onMouseEnter={hoverOn}
            onMouseLeave={hoverOff}
          >
            <FaVenus style={iconStyle} />
            <h4 className="fw-bold" style={{ color: "gold" }}>
              For Her
            </h4>
            <p className="text-light">
              Elegant, sensual, and timeless scents for every moment.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Collections;
