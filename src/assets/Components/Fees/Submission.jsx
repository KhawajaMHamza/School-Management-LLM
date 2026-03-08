import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { addDoc, collection } from "firebase/firestore/lite";
import { db } from "../../../config/firebase";
import { pageWrapper, pageTitle, card, inputStyle, labelStyle, submitBtn, addBtn } from "../../../styles/common";

const FeesForm = () => {
  const [userData, setUserData] = useState({
    stdName: "",
    month: "",
    className: "",
    payment: "",
    phone: "",
  });

  const navigate = useNavigate();

  const submitForm = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "fees"), userData);
      toast.success("Fees payment submitted");
      setUserData({ stdName: "", month: "", className: "", payment: "", phone: "" });
      navigate("/fees/structure");
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit fees");
    }
  };

  const handleChange = (key) => (e) => setUserData((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div style={pageWrapper}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 16 }}>
        <h1 style={pageTitle}>Fees Payment</h1>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={addBtn} onClick={() => navigate("/fees/structure")}>Fee Structure</button>
          <button style={addBtn} onClick={() => navigate("/fees/voucher")}>Fee Voucher</button>
          <button style={{ ...addBtn, backgroundColor: "#6b7280" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
        </div>
      </div>

      <div style={card}>
        <form onSubmit={submitForm} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Student Name</label>
              <input value={userData.stdName} onChange={handleChange("stdName")} style={inputStyle} required />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Month</label>
              <input value={userData.month} onChange={handleChange("month")} type="month" style={inputStyle} required />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Phone</label>
              <input value={userData.phone} onChange={handleChange("phone")} type="tel" style={inputStyle} required />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Class</label>
              <input value={userData.className} onChange={handleChange("className")} style={inputStyle} required />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontWeight: 600, color: "#0F172A" }}>Payment Method</div>
            <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
              {[
                { value: "netbanking", label: "Net Banking" },
                { value: "card", label: "Credit/Debit Card" },
                { value: "upi", label: "UPI" },
              ].map((option) => (
                <label key={option.value} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "#1E293B" }}>
                  <input
                    type="radio"
                    name="payment"
                    value={option.value}
                    checked={userData.payment === option.value}
                    onChange={handleChange("payment")}
                    required
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => navigate("/fees/structure")}
              style={{
                padding: "12px 22px",
                borderRadius: 12,
                border: "1px solid #E5E7EB",
                backgroundColor: "#F3F4F6",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button type="submit" style={submitBtn}>
              Submit Fees
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FeesForm;
