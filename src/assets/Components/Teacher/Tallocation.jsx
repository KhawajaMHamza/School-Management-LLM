import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { addDoc, collection } from "firebase/firestore/lite";
import { db } from "../../../config/firebase";
import { pageWrapper, pageTitle, card, inputStyle, labelStyle, submitBtn, addBtn } from "../../../styles/common";

const TeacherAllocate = () => {
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    className: "",
    subject: "",
    qualification: "",
    experience: "",
    gender: "",
  });

  const navigate = useNavigate();

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "teachers"), userData);
      toast.success("Teacher registered successfully");
      setUserData({
        firstName: "",
        lastName: "",
        email: "",
        className: "",
        subject: "",
        qualification: "",
        experience: "",
        gender: "",
      });
      navigate("/teachers");
    } catch (error) {
      console.error(error);
      toast.error("Failed to register teacher");
    }
  };

  const handleChange = (key) => (e) => setUserData((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div style={pageWrapper}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 16 }}>
        <h1 style={pageTitle}>Teacher Registration</h1>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={addBtn} onClick={() => navigate("/teachers")}>Teacher List</button>
          <button style={{ ...addBtn, backgroundColor: "#6b7280" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
        </div>
      </div>

      <div style={card}>
        <form onSubmit={submitForm} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>First Name</label>
              <input value={userData.firstName} onChange={handleChange("firstName")} style={inputStyle} required />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Last Name</label>
              <input value={userData.lastName} onChange={handleChange("lastName")} style={inputStyle} required />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Email</label>
              <input value={userData.email} onChange={handleChange("email")} type="email" style={inputStyle} required />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Class</label>
              <input value={userData.className} onChange={handleChange("className")} style={inputStyle} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Subject</label>
              <input value={userData.subject} onChange={handleChange("subject")} style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Qualification</label>
              <input value={userData.qualification} onChange={handleChange("qualification")} style={inputStyle} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Experience</label>
              <input value={userData.experience} onChange={handleChange("experience")} style={inputStyle} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Gender</label>
              <select value={userData.gender} onChange={handleChange("gender")} style={inputStyle} required>
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, flexWrap: "wrap" }}>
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
            <button type="submit" style={submitBtn}>
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeacherAllocate;
