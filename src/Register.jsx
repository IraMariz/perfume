import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaVenusMars,
  FaCalendarAlt,
  FaPhone,
  FaLock,
} from "react-icons/fa";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    gender: "",
    dob: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    // Basic validation
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.gender ||
      !formData.dob ||
      !formData.phone ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      alert("Please fill out all fields");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    // Simulate registration
    alert(`Welcome, ${formData.fullName}! Registration successful.`);
    setFormData({
      fullName: "",
      email: "",
      gender: "",
      dob: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });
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
    maxWidth: "450px",
    color: "#fff",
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
  };

  const selectStyle = { ...inputStyle, appearance: "none" };

  const arrowStyle = {
    position: "absolute",
    right: "15px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#d4af37",
    pointerEvents: "none",
  };

  const buttonStyle = {
    marginTop: "15px",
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
        <h2 style={titleStyle}>Create Account</h2>

        <form onSubmit={handleRegister}>
          <div style={inputWrapper}>
            <FaUser style={iconStyle} />
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={inputWrapper}>
            <FaEnvelope style={iconStyle} />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={inputWrapper}>
            <FaVenusMars style={iconStyle} />
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              style={selectStyle}
            >
              <option value="" disabled>
                Select Gender
              </option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <span style={arrowStyle}>▼</span>
          </div>

          <div style={inputWrapper}>
            <FaCalendarAlt style={iconStyle} />
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={inputWrapper}>
            <FaPhone style={iconStyle} />
            <input
              type="tel"
              name="phone"
              placeholder="Mobile Number"
              value={formData.phone}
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

          <div style={inputWrapper}>
            <FaLock style={iconStyle} />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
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
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
