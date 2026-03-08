import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { navbar, navbarInner, brand, brandIcon, brandText, navButton, navButtonHover } from "../../styles/common";

export default function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [hover, setHover] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (_) {
      // ignore
    }
    navigate("/login");
  };

  return (
    <header style={navbar}>
      <div style={navbarInner}>
        <div style={brand}>
          <div style={brandIcon}>
            <svg width={20} height={20} fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" fill="currentColor" />
              <path d="M3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6z" fill="currentColor" />
              <path d="M14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" fill="currentColor" />
            </svg>
          </div>
          <span style={brandText}>SchoolOS</span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          style={{ ...navButton, ...(hover ? navButtonHover : {}) }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Sign Out
        </button>
      </div>
    </header>
  );
}
