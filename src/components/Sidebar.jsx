import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaFileAlt, FaCog, FaBars } from "react-icons/fa";
import "./Sidebar.css";

function Sidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(true); // sidebar open/close state

  const toggleSidebar = () => setIsOpen(!isOpen);
  const isActive = (path) => location.pathname.startsWith(`/admin/${path}`);

  return (
    <>
      {/* Hamburger Button for mobile */}
      <button className={`sidebar-toggle ${isOpen ? "open" : ""}`} onClick={toggleSidebar}>
        <FaBars />
      </button>

      <div className={`watch-sidebar ${isOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <h2>ADMIN</h2>
        </div>

        <ul className="sidebar-menu">
          <li className={isActive("dashboard") ? "active" : ""}>
            <Link to="/admin/dashboard" aria-current={isActive("dashboard") ? "page" : undefined}>
              <FaTachometerAlt className="sidebar-icon" />
              <span className="menu-text">Dashboard</span>
            </Link>
          </li>
          <li className={isActive("users") ? "active" : ""}>
            <Link to="/admin/users" aria-current={isActive("users") ? "page" : undefined}>
              <FaUsers className="sidebar-icon" />
              <span className="menu-text">Users</span>
            </Link>
          </li>
          <li className={isActive("reports") ? "active" : ""}>
            <Link to="/admin/reports" aria-current={isActive("reports") ? "page" : undefined}>
              <FaFileAlt className="sidebar-icon" />
              <span className="menu-text">Reports</span>
            </Link>
          </li>
          <li className={isActive("settings") ? "active" : ""}>
            <Link to="/admin/settings" aria-current={isActive("settings") ? "page" : undefined}>
              <FaCog className="sidebar-icon" />
              <span className="menu-text">Settings</span>
            </Link>
          </li>
        </ul>

        <div className="sidebar-footer">
          <p>© 2026 Ira Mariz Mabunay</p>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
