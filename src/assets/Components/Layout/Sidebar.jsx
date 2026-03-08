import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  MdDashboard,
  MdClass,
  MdMenuBook,
  MdAssignment,
  MdPeople,
  MdPerson,
  MdPersonAdd,
  MdAttachMoney,
  MdPayment,
  MdReceipt,
  MdSchedule,
  MdGrade,
  MdSettings,
  MdLogout,
  MdMenu,
  MdSchool,
} from "react-icons/md";
import { useAuth } from "../../../context/AuthContext";

const navSections = [
  {
    title: "MAIN",
    items: [{ label: "Dashboard", path: "/dashboard", icon: MdDashboard }],
  },
  {
    title: "ACADEMICS",
    items: [
      { label: "Classes", path: "/classes", icon: MdClass },
      { label: "Subjects", path: "/subjects", icon: MdMenuBook },
      { label: "Syllabus", path: "/syllabus", icon: MdAssignment },
    ],
  },
  {
    title: "PEOPLE",
    items: [
      { label: "Students", path: "/students", icon: MdPeople },
      { label: "Teachers", path: "/teachers", icon: MdPerson },
      { label: "Admissions", path: "/admissions", icon: MdPersonAdd },
    ],
  },
  {
    title: "FINANCE",
    items: [
      { label: "Fee Structure", path: "/fees/structure", icon: MdAttachMoney },
      { label: "Fee Submission", path: "/fees/submission", icon: MdPayment },
      { label: "Voucher", path: "/fees/voucher", icon: MdReceipt },
    ],
  },
  {
    title: "EXAM",
    items: [
      { label: "Schedule", path: "/exam/schedule", icon: MdSchedule },
      { label: "Results", path: "/exam/results", icon: MdGrade },
    ],
  },
  {
    title: "SETTINGS",
    items: [{ label: "School Registration", path: "/school", icon: MdSettings }],
  },
];

const sidebarStyle = {
  position: "fixed",
  left: 0,
  top: 0,
  bottom: 0,
  width: "260px",
  backgroundColor: "#ffffff",
  boxShadow: "2px 0 15px rgba(0,0,0,0.08)",
  display: "flex",
  flexDirection: "column",
  zIndex: 100,
  overflowY: "auto",
};

const headerStyle = {
  background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
  padding: "20px 16px",
  display: "flex",
  alignItems: "center",
  gap: "12px",
};

const sectionLabelStyle = {
  fontSize: "11px",
  fontWeight: 700,
  color: "#9CA3AF",
  letterSpacing: "0.08em",
  padding: "16px 16px 4px",
  textTransform: "uppercase",
};

const activeNavItemStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px 16px",
  borderRadius: "10px",
  margin: "2px 8px",
  backgroundColor: "#4F46E5",
  color: "#ffffff",
  fontWeight: 600,
  fontSize: "14px",
  textDecoration: "none",
  cursor: "pointer",
};

const inactiveNavItemStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px 16px",
  borderRadius: "10px",
  margin: "2px 8px",
  color: "#374151",
  fontWeight: 500,
  fontSize: "14px",
  textDecoration: "none",
  cursor: "pointer",
};

const bottomStyle = {
  marginTop: "auto",
  padding: "16px",
  borderTop: "1px solid #F3F4F6",
};

export default function Sidebar({ open, isMobile, onToggle }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const userEmail = user?.email || "user@example.com";
  const initial = userEmail[0]?.toUpperCase() || "U";

  const responsiveStyle = {
    transform: isMobile ? (open ? "translateX(0)" : "translateX(-100%)") : "translateX(0)",
    transition: "transform 0.25s ease",
  };

  return (
    <aside style={{ ...sidebarStyle, ...responsiveStyle }} aria-label="Sidebar">
      <div style={headerStyle}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: "rgba(255,255,255,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MdSchool size={28} color="#ffffff" />
        </div>
        <div>
          <div style={{ color: "#ffffff", fontWeight: 700, fontSize: 16 }}>EduManage Pro</div>
          <div style={{ color: "#C4B5FD", fontSize: 12 }}>School Admin</div>
        </div>
        <button
          onClick={onToggle}
          style={{
            marginLeft: "auto",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            display: isMobile ? "block" : "none",
          }}
          aria-label="Toggle sidebar"
        >
          <MdMenu size={22} color="#ffffff" />
        </button>
      </div>

      <nav style={{ paddingBottom: 24 }}>
        {navSections.map((section) => (
          <div key={section.title}>
            <div style={sectionLabelStyle}>{section.title}</div>
            {section.items.map(({ label, path, icon: Icon }) => {
              const active = location.pathname === path;
              return (
                <NavLink key={path} to={path} style={active ? activeNavItemStyle : inactiveNavItemStyle}>
                  <Icon size={18} />
                  {label}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      <div style={bottomStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 9999,
              backgroundColor: "#4F46E5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontWeight: 700,
            }}
          >
            {initial}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, color: "#374151", fontWeight: 600 }}>{userEmail}</div>
          </div>
          <button
            onClick={logout}
            style={{
              border: "1px solid #EF4444",
              backgroundColor: "transparent",
              color: "#EF4444",
              padding: "6px 10px",
              borderRadius: 10,
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 12,
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}
