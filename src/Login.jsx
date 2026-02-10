import React, { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      alert("Please enter email and password");
      return;
    }
    // Simulate login
    alert(`Welcome back, ${formData.email}!`);
    setFormData({ email: "", password: "" });
  };

  const sectionStyle = {
    background: "linear-gradient(135deg, #0f0f0f, #1c1c1c, #2b2b2b)",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
    fontFamily: "'Playfair Display', serif",
  };

  const cardStyle = {
    background: "rgba(20,20,20,0.95)",
    backdropFilter: "blur(18px)",
    borderRadius: "22px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.8)",
    padding: "40px 35px",
    width: "100%",
    maxWidth: "420px",
    color: "#f5f5f5",
    border: "1px solid rgba(212,175,55,0.3)",
  };

  const titleStyle = {
    fontSize: "2.3rem",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: "2rem",
    background: "linear-gradient(90deg, #d4af37, #f5d77a)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "2px",
  };

  const inputWrapper = { position: "relative", marginBottom: "18px" };
  const inputStyle = {
    width: "100%",
    padding: "14px 15px 14px 45px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(212,175,55,0.4)",
    color: "#fff",
    outline: "none",
  };
  const iconStyle = {
    position: "absolute",
    top: "50%",
    left: "15px",
    transform: "translateY(-50%)",
    color: "#d4af37",
    fontSize: "1rem",
  };

  const buttonStyle = {
    marginTop: "12px",
    width: "100%",
    padding: "14px",
    borderRadius: "25px",
    border: "none",
    fontWeight: "600",
    letterSpacing: "1px",
    background: "linear-gradient(135deg, #d4af37, #f5d77a)",
    color: "#000",
    cursor: "pointer",
    transition: "0.3s",
  };

  return (
    <div style={sectionStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Login</h2>

        <form onSubmit={handleLogin}>
          <div style={inputWrapper}>
            <FaEnvelope style={iconStyle} />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={inputWrapper}>
            <FaLock style={iconStyle} />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            style={buttonStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 0 15px rgba(212,175,55,0.8)")
            }
            onMouseOut={(e) => (e.currentTarget.style.boxShadow = "none")}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
