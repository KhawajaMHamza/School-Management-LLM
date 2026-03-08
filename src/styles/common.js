export const pageWrapper = {
  padding: "32px",
  fontFamily: "'Segoe UI', sans-serif",
  backgroundColor: "#F8FAFC",
  minHeight: "100vh",
};

export const pageTitle = {
  fontSize: "24px",
  fontWeight: "700",
  color: "#0F172A",
  marginBottom: "24px",
};

export const card = {
  backgroundColor: "#ffffff",
  borderRadius: "16px",
  padding: "24px",
  boxShadow: "0 2px 15px rgba(0,0,0,0.06)",
  marginBottom: "24px",
};

export const inputStyle = {
  width: "100%",
  padding: "11px 16px",
  border: "2px solid #E5E7EB",
  borderRadius: "10px",
  fontSize: "14px",
  outline: "none",
  fontFamily: "'Segoe UI', sans-serif",
  boxSizing: "border-box",
};

export const labelStyle = {
  display: "block",
  fontSize: "13px",
  fontWeight: "600",
  color: "#374151",
  marginBottom: "6px",
};

export const fieldGroup = {
  marginBottom: "20px",
};

export const submitBtn = {
  background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
  color: "#fff",
  padding: "12px 32px",
  borderRadius: "10px",
  border: "none",
  fontWeight: "600",
  fontSize: "15px",
  cursor: "pointer",
  marginTop: "8px",
};

export const tableWrapper = {
  backgroundColor: "#fff",
  borderRadius: "16px",
  overflow: "hidden",
  boxShadow: "0 2px 15px rgba(0,0,0,0.06)",
};

export const tableHeader = {
  background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
  color: "white",
  padding: "14px 16px",
  textAlign: "left",
  fontSize: "13px",
  fontWeight: "600",
};

export const tableRow = (index) => ({
  backgroundColor: index % 2 === 0 ? "#ffffff" : "#F9FAFB",
  borderBottom: "1px solid #F3F4F6",
});

export const tableCell = {
  padding: "14px 16px",
  fontSize: "14px",
  color: "#374151",
};

export const editBtn = {
  backgroundColor: "#EEF2FF",
  color: "#4F46E5",
  border: "none",
  padding: "6px 14px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "13px",
  marginRight: "8px",
};

export const deleteBtn = {
  backgroundColor: "#FEF2F2",
  color: "#EF4444",
  border: "none",
  padding: "6px 14px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "13px",
};

export const addBtn = {
  background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
  color: "#fff",
  border: "none",
  padding: "10px 24px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "14px",
};

export const searchInput = {
  padding: "10px 16px",
  border: "2px solid #E5E7EB",
  borderRadius: "10px",
  fontSize: "14px",
  outline: "none",
  width: "280px",
};

export const sectionTitle = {
  fontSize: "16px",
  fontWeight: "700",
  color: "#0F172A",
  marginBottom: "20px",
  paddingBottom: "12px",
  borderBottom: "2px solid #F3F4F6",
};

export const gridTwo = {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "20px",
};

export const gridThree = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
};

export const badge = (color) => ({
  display: "inline-block",
  padding: "3px 10px",
  borderRadius: "20px",
  fontSize: "12px",
  fontWeight: "600",
  backgroundColor: color + "20",
  color: color,
});

export const navbar = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  zIndex: 20,
  height: 64,
  backgroundColor: "rgba(255,255,255,0.92)",
  backdropFilter: "blur(12px)",
  borderBottom: "1px solid rgba(226, 232, 240, 0.9)",
};

export const navbarInner = {
  maxWidth: 1100,
  margin: "0 auto",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 16px",
};

export const brand = {
  display: "flex",
  alignItems: "center",
  gap: 12,
};

export const brandIcon = {
  width: 40,
  height: 40,
  borderRadius: 16,
  background: "linear-gradient(135deg,#6366F1,#C084FC)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 8px 20px rgba(99, 102, 241, 0.2)",
};

export const brandText = {
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: "-0.02em",
  color: "#0F172A",
};

export const navButton = {
  padding: "10px 18px",
  borderRadius: 12,
  backgroundColor: "#4F46E5",
  border: "none",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer",
  boxShadow: "0 8px 18px rgba(79, 70, 229, 0.25)",
  transition: "background 150ms ease",
};

export const navButtonHover = {
  backgroundColor: "#4338CA",
};

export const cursorStyle = {
  position: "fixed",
  pointerEvents: "none",
  zIndex: 9999,
  width: 12,
  height: 12,
  borderRadius: "50%",
  backgroundColor: "rgba(79, 70, 229, 0.9)",
  transform: "translate(-50%, -50%)",
  mixBlendMode: "difference",
  animation: "cursorGlow 1.2s ease infinite",
};

export const cursorKeyframes = `@keyframes cursorGlow {
  0% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.6); }
  70% { box-shadow: 0 0 0 10px rgba(79, 70, 229, 0); }
  100% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); }
}`;
