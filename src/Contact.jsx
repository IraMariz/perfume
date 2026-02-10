import React, { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting Perfume Society. Our concierge will reach out shortly.");
    setFormData({ name: "", email: "", message: "" });
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 18px",
    marginBottom: "18px",
    borderRadius: "12px",
    border: "1px solid rgba(255,215,0,0.5)",
    background: "rgba(0,0,0,0.6)",
    color: "#fff",
    outline: "none",
  };

  const buttonStyle = {
    background: "linear-gradient(135deg, gold, #f5c542)",
    border: "none",
    borderRadius: "30px",
    padding: "14px",
    width: "100%",
    cursor: "pointer",
    fontWeight: "bold",
    color: "#000",
    letterSpacing: "1px",
    transition: "0.3s",
  };

  const cardStyle = {
    background: "linear-gradient(145deg, #0b0b0b, #1a1a1a)",
    padding: "30px",
    borderRadius: "20px",
    border: "1px solid gold",
    boxShadow: "0 15px 40px rgba(255,215,0,0.15)",
  };

  return (
    <div className="container py-5 text-white">
      <h2
        className="mb-2 text-center fw-bold"
        style={{ color: "gold", letterSpacing: "2px" }}
      >
        Contact Perfume Society
      </h2>
      <p className="text-center mb-5 text-light">
        Experience personalized fragrance service and premium support
      </p>

      <div className="row">
        {/* CONTACT INFO */}
        <div className="col-md-4 mb-4">
          <div style={cardStyle}>
            <h5 className="fw-bold mb-4" style={{ color: "gold" }}>
              Our Boutique
            </h5>

            <p>
              <FaMapMarkerAlt className="me-2" style={{ color: "gold" }} />
              123 Fragrance Avenue, Makati City, PH
            </p>
            <p>
              <FaPhone className="me-2" style={{ color: "gold" }} />
              +63 912 345 6789
            </p>
            <p>
              <FaEnvelope className="me-2" style={{ color: "gold" }} />
              concierge@perfumesociety.ph
            </p>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="col-md-8">
          <form style={cardStyle} onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              style={inputStyle}
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email Address"
              style={inputStyle}
              value={formData.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Tell us how we may assist you..."
              style={{ ...inputStyle, height: "140px" }}
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              style={buttonStyle}
              onMouseOver={(e) =>
                (e.currentTarget.style.boxShadow =
                  "0 10px 25px rgba(255,215,0,0.6)")
              }
              onMouseOut={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
