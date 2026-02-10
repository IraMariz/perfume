import React, { useState, useEffect } from "react";

function PerfumeStoreSettings() {
  // Default Settings
  const defaultSettings = {
    storeName: "Élégance Parfum",
    adminEmail: "admin@eleganceparfum.com",
    announcementFooter: "Complimentary luxury packaging on all orders",
    currency: "USD",
    timezone: "GMT+0",
    lowStockAlerts: true,
    orderAlerts: true,
    darkMode: true,
  };

  // State
  const [settings, setSettings] = useState(defaultSettings);

  // Apply Theme
  useEffect(() => {
    document.body.style.background = settings.darkMode
      ? "linear-gradient(135deg, #0f0f0f, #1c1c1c, #2b2b2b)"
      : "linear-gradient(135deg, #f8f4ee, #e6dcc8)";

    document.body.style.color = settings.darkMode ? "#fff" : "#1a1a1a";
  }, [settings.darkMode]);

  // Handlers
  const handleChange = (field, value) => {
    setSettings({ ...settings, [field]: value });
  };

  const handleSave = () => {
    alert("Luxury store settings saved successfully!");
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    alert("Settings restored to default.");
  };

  /* ================= STYLES ================= */

  const sectionStyle = {
    padding: "40px",
    fontFamily: "'Playfair Display', serif",
    minHeight: "100vh",
    transition: "0.4s",
  };

  const cardStyle = {
    padding: "30px",
    borderRadius: "18px",
    background: settings.darkMode
      ? "rgba(255,215,150,0.05)"
      : "rgba(255,255,255,0.9)",
    boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
    border: "1px solid rgba(212,175,55,0.3)",
  };

  const headingStyle = {
    textAlign: "center",
    fontSize: "2.8em",
    color: "#d4af37",
    marginBottom: "15px",
    letterSpacing: "2px",
  };

  const subtitleStyle = {
    textAlign: "center",
    marginBottom: "35px",
    opacity: 0.8,
    fontStyle: "italic",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "15px",
    fontWeight: "500",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #d4af37",
    background: "transparent",
    color: "inherit",
    marginTop: "5px",
  };

  const buttonStyle = {
    padding: "12px 25px",
    borderRadius: "25px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    letterSpacing: "1px",
    transition: "0.3s",
  };

  /* ================= RENDER ================= */

  return (
    <div style={sectionStyle}>
      <h1 style={headingStyle}>Luxury Perfume Settings</h1>

      <p style={subtitleStyle}>
        Manage your boutique perfume brand preferences
      </p>

      <div style={{ display: "grid", gap: "35px" }}>

        {/* Store Info */}
        <div style={cardStyle}>
          <h2 style={{ color: "#d4af37", marginBottom: "20px" }}>
            Boutique Information
          </h2>

          <label style={labelStyle}>
            Brand Name
            <input
              type="text"
              value={settings.storeName}
              onChange={(e) => handleChange("storeName", e.target.value)}
              style={inputStyle}
            />
          </label>

          <label style={labelStyle}>
            Administrator Email
            <input
              type="email"
              value={settings.adminEmail}
              onChange={(e) => handleChange("adminEmail", e.target.value)}
              style={inputStyle}
            />
          </label>

          <label style={labelStyle}>
            Footer Announcement
            <textarea
              value={settings.announcementFooter}
              onChange={(e) =>
                handleChange("announcementFooter", e.target.value)
              }
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </label>

          <label style={labelStyle}>
            Currency
            <select
              value={settings.currency}
              onChange={(e) => handleChange("currency", e.target.value)}
              style={inputStyle}
            >
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
              <option>JPY</option>
            </select>
          </label>

          <label style={labelStyle}>
            Timezone
            <select
              value={settings.timezone}
              onChange={(e) => handleChange("timezone", e.target.value)}
              style={inputStyle}
            >
              <option>GMT+0</option>
              <option>GMT+1</option>
              <option>GMT+8</option>
              <option>GMT-5</option>
            </select>
          </label>
        </div>

        {/* Notifications */}
        <div style={cardStyle}>
          <h2 style={{ color: "#d4af37", marginBottom: "20px" }}>
            Notifications
          </h2>

          <label style={labelStyle}>
            <input
              type="checkbox"
              checked={settings.lowStockAlerts}
              onChange={() =>
                handleChange("lowStockAlerts", !settings.lowStockAlerts)
              }
            />{" "}
            Low Stock Alerts
          </label>

          <label style={labelStyle}>
            <input
              type="checkbox"
              checked={settings.orderAlerts}
              onChange={() =>
                handleChange("orderAlerts", !settings.orderAlerts)
              }
            />{" "}
            New Order Notifications
          </label>
        </div>

        {/* Theme */}
        <div style={cardStyle}>
          <h2 style={{ color: "#d4af37", marginBottom: "20px" }}>
            Theme Mode
          </h2>

          <label style={labelStyle}>
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={() =>
                handleChange("darkMode", !settings.darkMode)
              }
            />{" "}
            Luxury Dark Mode
          </label>
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "20px" }}>

          <button
            onClick={handleSave}
            style={{
              ...buttonStyle,
              background: "linear-gradient(135deg, #d4af37, #f5d77a)",
              color: "#000",
            }}
          >
            Save Changes
          </button>

          <button
            onClick={handleReset}
            style={{
              ...buttonStyle,
              background: "#8b0000",
              color: "#fff",
            }}
          >
            Reset Settings
          </button>

        </div>

      </div>
    </div>
  );
}

export default PerfumeStoreSettings;
