import React from "react";
import { useLocation } from "react-router-dom";
import { MdNotifications, MdMenu, MdLogout } from "react-icons/md";
import { useAuth } from "../../../context/AuthContext";

const routeTitles = {
  "/dashboard": "Dashboard",
  "/classes": "Classes",
  "/classes/add": "Add Class",
  "/subjects": "Subjects",
  "/subjects/edit": "Edit Subject",
  "/syllabus": "Syllabus",
  "/syllabus/add": "Add Syllabus",
  "/students": "Students",
  "/students/edit": "Edit Student",
  "/students/transfer": "Transfer Students",
  "/teachers": "Teachers",
  "/teacher/add": "Add Teacher",
  "/teachers/allocate": "Teacher Allocation",
  "/school": "School Registration",
  "/fees/structure": "Fee Structure",
  "/fees/submission": "Fee Submission",
  "/fees/voucher": "Fees Voucher",
  "/admissions": "Admissions",
  "/exam/schedule": "Exam Schedule",
  "/exam/results": "Exam Results",
};

export default function Navbar({ onMenuToggle, isMobile }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const title = routeTitles[location.pathname] || "Dashboard";
  const userEmail = user?.email || "admin@example.com";
  const userInitial = (userEmail[0] || "A").toUpperCase();

  const headerStyle = {
    position: "fixed",
    top: 0,
    left: isMobile ? 0 : 260,
    right: 0,
    height: "64px",
    backgroundColor: "#ffffff",
    boxShadow: "0 1px 10px rgba(0,0,0,0.06)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 32px",
    zIndex: 99,
  };

  const userCardStyle = {
    display: "flex",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    padding: "10px 14px",
  };

  return (
    <header style={headerStyle}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <button
          onClick={onMenuToggle}
          style={{
            display: isMobile ? "flex" : "none",
            alignItems: "center",
            justifyContent: "center",
            width: 40,
            height: 40,
            borderRadius: 12,
            border: "none",
            background: "rgba(79,70,229,0.1)",
            cursor: "pointer",
          }}
          title="Open menu"
        >
          <MdMenu size={22} color="#4F46E5" />
        </button>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#0F172A" }}>{title}</div>
          <div style={{ fontSize: 12, color: "#64748B" }}>{new Date().toLocaleDateString()}</div>
        </div>
      </div>

      <div style={userCardStyle}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 9999,
            backgroundColor: "#4F46E5",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontWeight: 700,
          }}
        >
          {userInitial}
        </div>
        <div style={{ display: isMobile ? "none" : "block" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#0F172A" }}>{userEmail}</div>
        </div>
        <button
          onClick={logout}
          style={{
            border: "1px solid #EF4444",
            backgroundColor: "transparent",
            color: "#EF4444",
            padding: "8px 12px",
            borderRadius: 10,
            cursor: "pointer",
            fontWeight: 600,
            fontSize: 13,
          }}
          title="Logout"
        >
          <MdLogout size={18} />
        </button>
      </div>
    </header>
  );
}
