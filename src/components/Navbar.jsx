import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";

function Navbar() {
  const location = useLocation();
  const [activeLink, setActiveLink] = useState(location.pathname);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setActiveLink(location.pathname);
  }, [location.pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching for: ${searchQuery}`);
    setSearchQuery("");
    setShowSearch(false);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Login", path: "/login" },
    { name: "Register", path: "/register" },
  ];

  return (
    <nav
      style={{
        background: "rgba(255, 250, 245, 0.95)", // soft cream background
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderRadius: "15px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)", // subtle shadow
        padding: "0.5rem 1rem",
        position: "fixed",
        width: "100%",
        zIndex: 100,
      }}
      className="navbar navbar-expand-lg"
    >
      <div className="container d-flex align-items-center">
        {/* BRAND */}
        <Link
          to="/"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: "1.8rem",
            color: "#5A4631", // warm luxury brown
            textDecoration: "none",
            marginRight: "2rem",
          }}
        >
          Aurum Essence
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          style={{
            borderColor: "#5A4631",
          }}
        >
          <span
            className="navbar-toggler-icon"
            style={{ filter: "invert(0.2)" }}
          ></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul
            className="navbar-nav ms-auto align-items-center position-relative"
            style={{ gap: "0.75rem" }}
          >
            {/* SEARCH ICON */}
            <li className="nav-item d-flex align-items-center me-3">
              <FaSearch
                style={{
                  color: "#5A4631", // same luxury brown
                  cursor: "pointer",
                  fontSize: "1.2rem",
                }}
                onClick={() => setShowSearch(!showSearch)}
              />
              {showSearch && (
                <form
                  onSubmit={handleSearch}
                  className="d-flex ms-2"
                  style={{ transition: "width 0.3s ease" }}
                >
                  <input
                    type="text"
                    placeholder="Search fragrances..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      borderRadius: "25px",
                      border: "1px solid #C9B79C", // soft gold accent
                      padding: "6px 14px",
                      background: "rgba(250,250,245,0.8)",
                      color: "#5A4631",
                      outline: "none",
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "0.9rem",
                    }}
                  />
                </form>
              )}
            </li>

            {/* NAV LINKS */}
            {navLinks.map((link) => (
              <li key={link.path} className="nav-item position-relative">
                <Link
                  to={link.path}
                  onClick={() => setActiveLink(link.path)}
                  style={{
                    color: activeLink === link.path ? "#C9B79C" : "#5A4631",
                    padding: "6px 14px",
                    borderRadius: "12px",
                    textDecoration: "none",
                    fontWeight: 500,
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "0.95rem",
                    transition: "all 0.3s ease",
                    background:
                      activeLink === link.path
                        ? "rgba(201,183,156,0.15)" // soft gold highlight
                        : "transparent",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#C9B79C")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color =
                      activeLink === link.path ? "#C9B79C" : "#5A4631")
                  }
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
