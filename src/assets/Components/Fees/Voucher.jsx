import React from "react";
import { useNavigate } from "react-router-dom";
import { pageWrapper, pageTitle, card, addBtn } from "../../../styles/common";

const FeesVoucher = () => {
    const classes = [
        { className: "Class 1", admission: 2000, monthly: 1500, exam: 500 },
        { className: "Class 2", admission: 2000, monthly: 1500, exam: 500 },
        { className: "Class 3", admission: 2200, monthly: 1600, exam: 600 },
        { className: "Class 4", admission: 2500, monthly: 1700, exam: 600 },
        { className: "Class 5", admission: 2500, monthly: 1800, exam: 700 },
        { className: "Class 6", admission: 3000, monthly: 2000, exam: 800 },
        { className: "Class 7", admission: 3200, monthly: 2100, exam: 800 },
        { className: "Class 8", admission: 3500, monthly: 2300, exam: 900 },
        { className: "Class 9", admission: 4000, monthly: 2500, exam: 1000 },
        { className: "Matric (Class 10)", admission: 4000, monthly: 2600, exam: 1200 },
    ];

    const navigate = useNavigate();
    return (
        <>
            <div style={pageWrapper}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 16 }}>
                <h1 style={pageTitle}>Fee Voucher</h1>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <button style={addBtn} onClick={() => navigate("/fees/structure")}>Fee Structure</button>
                  <button style={addBtn} onClick={() => navigate("/fees/submission")}>Fees Payment</button>
                  <button style={{ ...addBtn, backgroundColor: "#6b7280" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
                </div>
              </div>

              <div style={card}>
                <p style={{ margin: 0, color: "#334155", marginBottom: 16 }}>
                  Choose a class below to view the fee voucher details. Click “Pay Now” to proceed to payment.
                </p>

                {/* Voucher Grid */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
                  {classes.map((item, index) => {
                    const total = item.admission + item.monthly + item.exam;

                    return (
                      <div
                        key={index}
                        style={{
                          border: "1px dashed #1E40AF",
                          borderRadius: 16,
                          padding: 18,
                          boxShadow: "0 10px 18px rgba(0,0,0,0.06)",
                          backgroundColor: "#ffffff",
                          display: "flex",
                          flexDirection: "column",
                          gap: 12,
                        }}
                      >
                        <div style={{ textAlign: "center" }}>
                          <p style={{ fontSize: 12, color: "#64748B", margin: 0 }}>Fee Payment Voucher</p>
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontWeight: 600 }}>
                          <span>Class</span>
                          <span style={{ color: "#1D4ED8" }}>{item.className}</span>
                        </div>

                        <div style={{ display: "grid", gap: 8, fontSize: 14, color: "#334155" }}>
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span>Admission Fee</span>
                            <span>Rs {item.admission}</span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span>Monthly Fee</span>
                            <span>Rs {item.monthly}</span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span>Exam Fee</span>
                            <span>Rs {item.exam}</span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #E2E8F0", paddingTop: 8, fontWeight: 600, color: "#1D4ED8" }}>
                            <span>Total</span>
                            <span>Rs {total}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => navigate("/fees/submission")}
                          style={{
                            marginTop: 12,
                            backgroundColor: "#1E40AF",
                            color: "#fff",
                            borderRadius: 10,
                            padding: "10px 14px",
                            border: "none",
                            cursor: "pointer",
                          }}
                        >
                          Pay Now
                        </button>
                      </div>
                    );
                  })}
                </div>

              </div>
            </div>
        </>
    );
};

export default FeesVoucher;
