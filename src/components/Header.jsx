import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

const navLinks = [
  { path: "/", label: "Bosh sahifa", end: true },
  { path: "/materials", label: "Ma'ruzalar" },
  { path: "/tests", label: "Testlar" },
  { path: "/resources", label: "Manbalar" },
];

const Header = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeSidebar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  return (
    <header className="header">
      {/* LOGO */}
      <div className="logo-container">
        <NavLink to="/" className="logo" onClick={closeSidebar}>
          <div className="logo-image">
            <img src="/Logo.png" alt="Logo" />
          </div>

          <div className="logo-info">
            <span className="logo-text">TOPOGRAFIYA</span>
            <span className="logo-subtitle">
              KARTOGRAFIYA VA GAT
            </span>
          </div>
        </NavLink>
      </div>

      {/* DESKTOP NAVIGATION */}
      <nav className="nav">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.end}
            className={({ isActive }) =>
              isActive ? "nav-link active-link" : "nav-link"
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* MOBILE MENU BUTTON */}
      <button
        className={`burger-menu ${isSidebarOpen ? "burger-active" : ""}`}
        onClick={toggleSidebar}
        aria-label={isSidebarOpen ? "Menyuni yopish" : "Menyuni ochish"}
        aria-expanded={isSidebarOpen}
        aria-controls="mobile-sidebar"
      >
        <span className="burger-bar"></span>
        <span className="burger-bar"></span>
        <span className="burger-bar"></span>
      </button>

      {/* MOBILE BACKDROP */}
      <div
        className={`backdrop ${isSidebarOpen ? "backdrop-visible" : ""}`}
        onClick={closeSidebar}
      />

      {/* MOBILE SIDEBAR */}
      <aside
        id="mobile-sidebar"
        className={`sidebar ${isSidebarOpen ? "show" : ""}`}
        aria-hidden={!isSidebarOpen}
      >
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <img src="/Logo.png" alt="" />
            <div>
              <strong>TOPOGRAFIYA</strong>
              <span>KARTOGRAFIYA VA GAT</span>
            </div>
          </div>

          <button
            className="close-btn"
            onClick={closeSidebar}
            aria-label="Menyuni yopish"
          >
            &times;
          </button>
        </div>

        <div className="sidebar-caption">
          ASOSIY BO'LIMLAR
        </div>

        <nav className="sidebar-nav">
          {navLinks.map((link, index) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              onClick={closeSidebar}
              className={({ isActive }) =>
                isActive
                  ? "sidebar-link sidebar-active"
                  : "sidebar-link"
              }
            >
              <span className="sidebar-number">
                0{index + 1}
              </span>

              <span>{link.label}</span>

              <span className="sidebar-arrow">↗</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span>ELEKTRON O'QUV QO'LLANMA</span>
          <span>TOPOGRAFIYA • KARTOGRAFIYA • GAT</span>
        </div>
      </aside>
    </header>
  );
};

export default Header;