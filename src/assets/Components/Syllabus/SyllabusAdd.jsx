import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../../config/firebase";
import { toast } from "react-hot-toast";
import { pageWrapper, pageTitle, card, inputStyle, labelStyle, submitBtn, addBtn } from "../../../styles/common";

export default function SyllabusAdd() {
  const [form, setForm] = useState({
    subjectName: "",
    className: "",
    bookName: "",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.subjectName.trim() || !form.className.trim() || !form.bookName.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await addDoc(collection(db, "syllabus"), {
        ...form,
        createdAt: new Date(),
      });
      toast.success("Syllabus added");
      setForm({ subjectName: "", className: "", bookName: "" });
    } catch (err) {
      console.error(err);
      toast.error("Failed to add syllabus");
    }
  };

  return (
    <div style={pageWrapper}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 12, marginBottom: 24 }}>
        <h1 style={pageTitle}>Add Syllabus</h1>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={addBtn} onClick={() => navigate("/syllabus")}>Syllabus List</button>
          <button style={{ ...addBtn, backgroundColor: "#6b7280" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
        </div>
      </div>

      <div style={card}>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Subject Name</label>
              <input
                value={form.subjectName}
                onChange={(e) => setForm((prev) => ({ ...prev, subjectName: e.target.value }))}
                style={inputStyle}
                placeholder="e.g. Physics"
                required
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Class Name</label>
              <input
                value={form.className}
                onChange={(e) => setForm((prev) => ({ ...prev, className: e.target.value }))}
                style={inputStyle}
                placeholder="e.g. 11th"
                required
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Book Name</label>
              <input
                value={form.bookName}
                onChange={(e) => setForm((prev) => ({ ...prev, bookName: e.target.value }))}
                style={inputStyle}
                placeholder="e.g. Physics Vol 1"
                required
              />
            </div>
          </div>

          <button type="submit" style={submitBtn}>Submit</button>
        </form>
      </div>
    </div>
  );
}
