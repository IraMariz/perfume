import React from "react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div
        style={{
          marginLeft: "250px",  // fixed sidebar width
          flexGrow: 1,
          padding: "30px",
          backgroundColor: "#12121f",
          minHeight: "100vh",
        }}
      >
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;
