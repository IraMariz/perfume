import React, { useState } from "react";

function PerfumeStoreDashboard() {

  // Dashboard Data
  const [inventory, setInventory] = useState(420);
  const [salesToday, setSalesToday] = useState(68);
  const [pendingOrders, setPendingOrders] = useState(15);

  const [topScents, setTopScents] = useState([
    { name: "Golden Oud", sold: 24 },
    { name: "Midnight Rose", sold: 19 },
    { name: "Royal Amber", sold: 15 },
  ]);

  const [quickNotes, setQuickNotes] = useState([
    "Restock Golden Oud",
    "Launch Signature Collection",
    "Email VIP customers",
  ]);

  // Luxury Card Style
  const cardStyle = (gradient) => ({
    padding: "28px",
    borderRadius: "22px",
    background: gradient,
    color: "#f5e6c8",
    boxShadow: "0 15px 40px rgba(0,0,0,0.6)",
    textAlign: "center",
    backdropFilter: "blur(12px)",
    transition: "all 0.3s ease",
    cursor: "pointer",
    border: "1px solid rgba(255,215,0,0.3)",
  });

  // Background
  const sectionStyle = {
    padding: "40px",
    minHeight: "100vh",
    fontFamily: "'Playfair Display', serif",

    backgroundImage: `
      linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)),
      url('/assets/luxury-perfume.png')
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  // Title
  const headingStyle = {
    color: "#d4af37",
    marginBottom: "40px",
    fontSize: "3em",
    textAlign: "center",
    letterSpacing: "2px",
    textShadow: "0 0 25px rgba(212,175,55,0.6)",
  };

  // List Cards
  const listCardStyle = {
    marginTop: "35px",
    padding: "28px",
    borderRadius: "22px",

    background: "rgba(0,0,0,0.65)",
    backdropFilter: "blur(15px)",

    color: "#f5e6c8",
    border: "1px solid rgba(212,175,55,0.3)",

    boxShadow: "0 15px 40px rgba(0,0,0,0.6)",
  };

  const listItemStyle = {
    lineHeight: "1.9em",
    letterSpacing: "0.5px",
  };

  return (
    <div style={sectionStyle}>

      <h1 style={headingStyle}>
        Luxury Perfume Store Dashboard
      </h1>

      {/* Stats Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "30px",
        }}
      >

        {/* Inventory */}
        <div
          style={cardStyle("linear-gradient(135deg, #2c2c2c, #000)")}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <h2>Available Bottles</h2>
          <p style={{ fontSize: "2.7em", fontWeight: "bold", color: "#d4af37" }}>
            {inventory}
          </p>
        </div>

        {/* Sales */}
        <div
          style={cardStyle("linear-gradient(135deg, #4b3621, #000)")}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <h2>Sold Today</h2>
          <p style={{ fontSize: "2.7em", fontWeight: "bold", color: "#ffd700" }}>
            {salesToday}
          </p>
        </div>

        {/* Orders */}
        <div
          style={cardStyle("linear-gradient(135deg, #1a1a1a, #3a2f1c)")}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <h2>Pending Orders</h2>
          <p style={{ fontSize: "2.7em", fontWeight: "bold", color: "#f5e6c8" }}>
            {pendingOrders}
          </p>
        </div>

      </div>

      {/* Top Scents */}
      <div style={listCardStyle}>
        <h2 style={{ marginBottom: "15px", color: "#d4af37" }}>
          Best-Selling Scents
        </h2>

        <ul>
          {topScents.map((item, index) => (
            <li key={index} style={listItemStyle}>
              {item.name} — {item.sold} bottles sold
            </li>
          ))}
        </ul>
      </div>

      {/* Notes */}
      <div style={listCardStyle}>
        <h2 style={{ marginBottom: "15px", color: "#ffd700" }}>
          Manager Notes
        </h2>

        <ul>
          {quickNotes.map((note, index) => (
            <li key={index} style={listItemStyle}>
              {note}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}

export default PerfumeStoreDashboard;
