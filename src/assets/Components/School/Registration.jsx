import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { addDoc, collection } from "firebase/firestore/lite";
import { db } from "../../../config/firebase";
import {
  pageWrapper,
  pageTitle,
  card,
  inputStyle,
  labelStyle,
  submitBtn,
  addBtn,
} from "../../../styles/common";

const SchoolReg = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    fatherName: "",
    email: "",
    class: "",
    subject: "",
    cnic: "",
    qualification: "",
    experience: "",
    age: "",
    address: "",
    lastSchool: "",
    phone: "",
    gender: "",
  });

  const handleChange = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim()) {
      toast.error("Please fill in required fields");
      return;
    }

    setSaving(true);

    try {
      await addDoc(collection(db, "schools"), {
        ...form,
        createdAt: new Date(),
      });
      toast.success("Registration submitted successfully");
      setForm({
        firstName: "",
        lastName: "",
        fatherName: "",
        email: "",
        class: "",
        subject: "",
        cnic: "",
        qualification: "",
        experience: "",
        age: "",
        address: "",
        lastSchool: "",
        phone: "",
        gender: "",
      });
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit registration");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={pageWrapper}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 24,
        }}
      >
        <h1 style={pageTitle}>School Registration</h1>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={addBtn} onClick={() => navigate("/dashboard")}>Dashboard</button>
        </div>
      </div>

      <div style={card}>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>First Name</label>
              <input value={form.firstName} onChange={handleChange("firstName")} style={inputStyle} required />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Last Name</label>
              <input value={form.lastName} onChange={handleChange("lastName")} style={inputStyle} required />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Email</label>
              <input
                value={form.email}
                onChange={handleChange("email")}
                type="email"
                style={inputStyle}
                required
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Class</label>
              <input value={form.class} onChange={handleChange("class")} style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Subject</label>
              <input value={form.subject} onChange={handleChange("subject")} style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Father's Name</label>
              <input value={form.fatherName} onChange={handleChange("fatherName")} style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Age</label>
              <input value={form.age} onChange={handleChange("age")} style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>CNIC / Bay Form No</label>
              <input value={form.cnic} onChange={handleChange("cnic")} style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Qualification</label>
              <input value={form.qualification} onChange={handleChange("qualification")} style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Experience</label>
              <input value={form.experience} onChange={handleChange("experience")} style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Phone</label>
              <input value={form.phone} onChange={handleChange("phone")} style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Last School</label>
              <input value={form.lastSchool} onChange={handleChange("lastSchool")} style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Address</label>
              <input value={form.address} onChange={handleChange("address")} style={inputStyle} />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <label style={labelStyle}>Gender</label>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={form.gender === "male"}
                  onChange={handleChange("gender")}
                  required
                />
                <span>Male</span>
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={form.gender === "female"}
                  onChange={handleChange("gender")}
                />
                <span>Female</span>
              </label>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "flex-end" }}>
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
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
              {saving ? "Saving…" : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SchoolReg;
