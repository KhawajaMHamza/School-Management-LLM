import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../../config/firebase";
import { toast } from "react-hot-toast";
import { pageWrapper, pageTitle, card, inputStyle, labelStyle, submitBtn, addBtn } from "../../../styles/common";

export default function SubjectAdd() {
  const [form, setForm] = useState({
    subjectName: "",
    className: "",
    group: "",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.subjectName.trim() || !form.className.trim() || !form.group.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await addDoc(collection(db, "subjects"), {
        ...form,
        createdAt: new Date(),
      });

      toast.success("Subject saved successfully");
      setForm({ subjectName: "", className: "", group: "" });
    } catch (err) {
      console.error(err);
      toast.error("Failed to save subject");
    }
  };

  return (
    <div style={pageWrapper}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 12, marginBottom: 24 }}>
        <h1 style={pageTitle}>Add Subject</h1>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={addBtn} onClick={() => navigate("/subjects")}>Subject List</button>
          <button style={{ ...addBtn, backgroundColor: "#6b7280" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
        </div>
      </div>

      <div style={card}>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Subject</label>
              <input
                value={form.subjectName}
                onChange={(e) => setForm((prev) => ({ ...prev, subjectName: e.target.value }))}
                style={inputStyle}
                placeholder="English, Math, ..."
                required
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Class</label>
              <input
                value={form.className}
                onChange={(e) => setForm((prev) => ({ ...prev, className: e.target.value }))}
                style={inputStyle}
                placeholder="10th, 11th, ..."
                required
              />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontWeight: 600, color: "#0F172A" }}>Group</div>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              {[
                { label: "Pre-Medical", value: "Pre-Medical" },
                { label: "Pre-Engineering", value: "Pre-Engineering" },
              ].map((option) => (
                <label key={option.value} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, color: "#334155" }}>
                  <input
                    type="radio"
                    name="group"
                    value={option.value}
                    checked={form.group === option.value}
                    onChange={(e) => setForm((prev) => ({ ...prev, group: e.target.value }))}
                    style={{ width: 16, height: 16 }}
                    required
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>

          <button type="submit" style={submitBtn}>Submit</button>
        </form>
      </div>
    </div>
  );
}
