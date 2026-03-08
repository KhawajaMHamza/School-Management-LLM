import React from "react";
import { useNavigate } from "react-router-dom";
import { pageWrapper, pageTitle, card, addBtn } from "../../../styles/common";

const FeesStr = () => {
  const classes = [
    { name: "Class 1", admission: "2000", monthly: "1500", exam: "500" },
    { name: "Class 2", admission: "2000", monthly: "1500", exam: "500" },
    { name: "Class 3", admission: "2200", monthly: "1600", exam: "600" },
    { name: "Class 4", admission: "2500", monthly: "1700", exam: "600" },
    { name: "Class 5", admission: "2500", monthly: "1800", exam: "700" },
    { name: "Class 6", admission: "3000", monthly: "2000", exam: "800" },
    { name: "Class 7", admission: "3200", monthly: "2100", exam: "800" },
    { name: "Class 8", admission: "3500", monthly: "2300", exam: "900" },
    { name: "Class 9", admission: "4000", monthly: "2500", exam: "1000" },
    { name: "Matric (Class 10)", admission: "4000", monthly: "2600", exam: "1200" },
  ];
  const navigate = useNavigate();

  return (
    <div style={pageWrapper}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
          marginBottom: 16,
        }}
      >
        <h1 style={pageTitle}>Fee Structure</h1>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={addBtn} onClick={() => navigate("/fees/submission")}>Fees Payment</button>
          <button style={addBtn} onClick={() => navigate("/fees/voucher")}>Fees Voucher</button>
          <button style={{ ...addBtn, backgroundColor: "#6b7280" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
        </div>
      </div>

      <div style={card}>
        <p style={{ margin: 0, color: "#334155", marginBottom: 16 }}>
          This fee structure is for Class 1 through Matric. Values are for reference and may be updated by the school.
        </p>
        <div style={{ display: "grid", gap: 16 }}>
          {classes.map((item, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #E2E8F0",
                borderRadius: 16,
                overflow: "hidden",
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px 18px",
                  backgroundColor: "#1E40AF",
                  color: "#fff",
                }}
              >
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{item.name}</h2>
              </div>

              <div style={{ padding: "18px", display: "grid", gap: 12, color: "#475569" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Admission Fee:</span>
                  <span style={{ fontWeight: 600, color: "#2563EB" }}>Rs {item.admission}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Monthly Fee:</span>
                  <span style={{ fontWeight: 600, color: "#2563EB" }}>Rs {item.monthly}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Exam Fee:</span>
                  <span style={{ fontWeight: 600, color: "#2563EB" }}>Rs {item.exam}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 20, textAlign: "center", color: "#1D4ED8", fontSize: 13 }}>
          *Fees may change according to school policy
        </p>
      </div>
    </div>
  );
};

export default FeesStr;
