import React, { useState } from "react";

function PerfumeStoreReports() {

  /* ================= DATA ================= */

  const [dailySales] = useState([
    { scent: "Golden Oud", sold: 25, revenue: 2500 },
    { scent: "Midnight Rose", sold: 18, revenue: 1980 },
    { scent: "Royal Amber", sold: 12, revenue: 1560 },
  ]);

  const [orderActivity] = useState([
    { orderId: 501, customer: "Alice", status: "Delivered" },
    { orderId: 502, customer: "Bob", status: "Processing" },
    { orderId: 503, customer: "Charlie", status: "Cancelled" },
  ]);

  const [inventoryAudit] = useState([
    { scent: "Golden Oud", stock: 40 },
    { scent: "Midnight Rose", stock: 28 },
    { scent: "Royal Amber", stock: 22 },
  ]);

  const [alerts] = useState([
    "Restock Midnight Rose (Low Stock)",
    "Launch Signature Collection Promo",
    "Prepare VIP Member Discount",
  ]);

  /* ================= CALCULATIONS ================= */

  const totalSold = dailySales.reduce((sum, item) => sum + item.sold, 0);

  const totalRevenue = dailySales.reduce(
    (sum, item) => sum + item.revenue,
    0
  );

  const lowStock = inventoryAudit.filter(
    (item) => item.stock < 25
  );

  /* ================= STYLES ================= */

  const sectionStyle = {
    padding: "40px",
    minHeight: "100vh",
    fontFamily: "'Playfair Display', serif",

    backgroundImage: `
      linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.85)),
      url('/assets/luxury-perfume.png')
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",

    color: "#f5e6c8",
  };

  const headingStyle = {
    color: "#d4af37",
    fontSize: "3em",
    textAlign: "center",
    marginBottom: "15px",
    letterSpacing: "2px",
  };

  const subText = {
    textAlign: "center",
    marginBottom: "35px",
    opacity: 0.85,
  };

  const cardStyle = {
    marginBottom: "35px",
    padding: "28px",
    borderRadius: "22px",

    background: "rgba(0,0,0,0.7)",
    backdropFilter: "blur(15px)",

    border: "1px solid rgba(212,175,55,0.3)",
    boxShadow: "0 15px 40px rgba(0,0,0,0.7)",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
  };

  const thStyle = {
    padding: "14px",
    background: "rgba(212,175,55,0.15)",
    color: "#d4af37",
    textTransform: "uppercase",
  };

  const tdStyle = {
    padding: "13px",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  };

  const highlight = {
    color: "#ffd700",
    fontWeight: "600",
  };

  /* ================= JSX ================= */

  return (
    <div style={sectionStyle}>

      <h1 style={headingStyle}>
        Perfume Store Performance Reports
      </h1>

      <p style={subText}>
        Monitor sales, revenue, orders, and inventory of your luxury fragrance
        collections.
      </p>

      {/* ================= SUMMARY ================= */}

      <div style={cardStyle}>

        <h2 style={{ color: "#d4af37", marginBottom: "15px" }}>
          Daily Performance Summary
        </h2>

        <p>Total Bottles Sold: <span style={highlight}>{totalSold}</span></p>

        <p>
          Total Revenue: <span style={highlight}>₱{totalRevenue}</span>
        </p>

        <p>
          Low Stock Items:{" "}
          <span style={highlight}>{lowStock.length}</span>
        </p>

      </div>

      {/* ================= SALES ================= */}

      <div style={cardStyle}>

        <h2 style={{ color: "#ffd700", marginBottom: "15px" }}>
          Sales by Fragrance
        </h2>

        <table style={tableStyle}>

          <thead>
            <tr>
              <th style={thStyle}>Fragrance</th>
              <th style={thStyle}>Bottles Sold</th>
              <th style={thStyle}>Revenue (₱)</th>
            </tr>
          </thead>

          <tbody>
            {dailySales.map((item, index) => (
              <tr key={index}>

                <td style={tdStyle}>{item.scent}</td>
                <td style={tdStyle}>{item.sold}</td>
                <td style={tdStyle}>{item.revenue}</td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

      {/* ================= ORDERS ================= */}

      <div style={cardStyle}>

        <h2 style={{ color: "#ffb74d", marginBottom: "15px" }}>
          Recent Orders Activity
        </h2>

        <table style={tableStyle}>

          <thead>
            <tr>
              <th style={thStyle}>Order ID</th>
              <th style={thStyle}>Customer</th>
              <th style={thStyle}>Status</th>
            </tr>
          </thead>

          <tbody>
            {orderActivity.map((order, index) => (
              <tr key={index}>

                <td style={tdStyle}>{order.orderId}</td>
                <td style={tdStyle}>{order.customer}</td>

                <td style={tdStyle}>
                  <span
                    style={{
                      color:
                        order.status === "Delivered"
                          ? "#7CFC98"
                          : order.status === "Processing"
                          ? "#ffd700"
                          : "#ff6b6b",
                      fontWeight: "600",
                    }}
                  >
                    {order.status}
                  </span>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

      {/* ================= INVENTORY ================= */}

      <div style={cardStyle}>

        <h2 style={{ color: "#81c784", marginBottom: "15px" }}>
          Inventory Status
        </h2>

        <table style={tableStyle}>

          <thead>
            <tr>
              <th style={thStyle}>Fragrance</th>
              <th style={thStyle}>Stock Remaining</th>
            </tr>
          </thead>

          <tbody>
            {inventoryAudit.map((item, index) => (

              <tr key={index}>

                <td style={tdStyle}>{item.scent}</td>

                <td style={tdStyle}>
                  <span
                    style={{
                      color:
                        item.stock < 25
                          ? "#ff6b6b"
                          : "#7CFC98",
                      fontWeight: "600",
                    }}
                  >
                    {item.stock}
                  </span>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

      {/* ================= ALERTS ================= */}

      <div style={cardStyle}>

        <h2 style={{ color: "#ba68c8", marginBottom: "15px" }}>
          Promotions & Alerts
        </h2>

        <ul style={{ lineHeight: "1.9em" }}>

          {alerts.map((note, index) => (
            <li key={index}>{note}</li>
          ))}

        </ul>

      </div>

    </div>
  );
}

export default PerfumeStoreReports;
