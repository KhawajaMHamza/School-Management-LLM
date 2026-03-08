import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../../config/firebase";
import { pageWrapper, pageTitle, card, inputStyle, labelStyle, submitBtn, addBtn } from "../../../styles/common";

export default function TeacherAdd() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    qualification: "",
    joiningDate: "",
  });

  const handleChange = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) {
      toast.error("Please fill in required fields");
      return;
    }

    setSaving(true);

    try {
      await addDoc(collection(db, "teachers"), {
        ...form,
        createdAt: new Date(),
      });
      toast.success("Teacher added successfully");
      setForm({
        fullName: "",
        email: "",
        phone: "",
        subject: "",
        qualification: "",
        joiningDate: "",
      });
      navigate("/teachers");
    } catch (err) {
      toast.error("Failed to add teacher");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={pageWrapper}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 12, marginBottom: 24 }}>
        <h1 style={pageTitle}>Add Teacher</h1>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={addBtn} onClick={() => navigate("/teachers")}>Teacher List</button>
          <button style={{ ...addBtn, backgroundColor: "#6b7280" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
        </div>
      </div>

      <div style={card}>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Full Name</label>
              <input value={form.fullName} onChange={handleChange("fullName")} style={inputStyle} required />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Email</label>
              <input value={form.email} onChange={handleChange("email")} type="email" style={inputStyle} required />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Phone</label>
              <input value={form.phone} onChange={handleChange("phone")} type="tel" style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Subject</label>
              <input value={form.subject} onChange={handleChange("subject")} style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Qualification</label>
              <input value={form.qualification} onChange={handleChange("qualification")} style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Joining Date</label>
              <input value={form.joiningDate} onChange={handleChange("joiningDate")} type="date" style={inputStyle} />
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "flex-end" }}>
            <button
              type="button"
              onClick={() => navigate("/teachers")}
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
            <button type="submit" style={submitBtn} disabled={saving}>
              {saving ? "Saving…" : "Add Teacher"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
