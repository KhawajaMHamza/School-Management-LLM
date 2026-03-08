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

const Admission = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    fatherName: "",
    fatherCnic: "",
    email: "",
    class: "",
    bayForm: "",
    address: "",
    lastSchool: "",
    phone: "",
    gender: "",
    age: "",
  });

  const handleChange = (key) => (e) =>
    setUserData((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userData.firstName.trim() || !userData.lastName.trim() || !userData.email.trim()) {
      toast.error("Please fill in required fields");
      return;
    }

    setSaving(true);

    try {
      await addDoc(collection(db, "admissions"), {
        ...userData,
        createdAt: new Date(),
      });

      toast.success("Admission submitted successfully");
      setUserData({
        firstName: "",
        lastName: "",
        fatherName: "",
        fatherCnic: "",
        email: "",
        class: "",
        bayForm: "",
        address: "",
        lastSchool: "",
        phone: "",
        gender: "",
        age: "",
      });
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit admission");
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
        <h1 style={pageTitle}>Admission Form</h1>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={addBtn} onClick={() => navigate("/dashboard")}>Dashboard</button>
        </div>
      </div>

      <div style={card}>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>First Name</label>
              <input
                value={userData.firstName}
                onChange={handleChange("firstName")}
                style={inputStyle}
                required
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Last Name</label>
              <input
                value={userData.lastName}
                onChange={handleChange("lastName")}
                style={inputStyle}
                required
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Email</label>
              <input
                value={userData.email}
                onChange={handleChange("email")}
                type="email"
                style={inputStyle}
                required
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Class</label>
              <input
                value={userData.class}
                onChange={handleChange("class")}
                style={inputStyle}
                required
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Father's Name</label>
              <input
                value={userData.fatherName}
                onChange={handleChange("fatherName")}
                style={inputStyle}
                required
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Age</label>
              <input
                value={userData.age}
                onChange={handleChange("age")}
                style={inputStyle}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Father's CNIC</label>
              <input
                value={userData.fatherCnic}
                onChange={handleChange("fatherCnic")}
                style={inputStyle}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Bay Form No</label>
              <input
                value={userData.bayForm}
                onChange={handleChange("bayForm")}
                style={inputStyle}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Phone</label>
              <input
                value={userData.phone}
                onChange={handleChange("phone")}
                style={inputStyle}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Last School</label>
              <input
                value={userData.lastSchool}
                onChange={handleChange("lastSchool")}
                style={inputStyle}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Address</label>
              <input
                value={userData.address}
                onChange={handleChange("address")}
                style={inputStyle}
              />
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
                  checked={userData.gender === "male"}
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
                  checked={userData.gender === "female"}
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

export default Admission;
