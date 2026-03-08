import React, { useState } from "react";
import { toast } from "react-toastify";
import { addDoc, collection } from "firebase/firestore/lite";
import { db } from "../../../config/firebase";
import { useNavigate } from "react-router-dom";
import {
  pageWrapper,
  pageTitle,
  inputStyle,
  labelStyle,
  submitBtn,
  card,
} from "../../../styles/common";

const formSection = {
  maxWidth: 520,
  margin: "0 auto",
  marginTop: 24,
};

const field = {
  marginBottom: 18,
};

export default function ClassForm() {
  const [userData, setUserData] = useState({ name: "", className: "", age: "" });
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const SubmitForm = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await addDoc(collection(db, "classes"), userData);
      toast.success("Class created successfully", { position: "top-right" });
      navigate("/classes");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create class", { position: "top-right" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={pageWrapper}>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 style={pageTitle}>Class Form</h1>
          <p style={{ color: "#64748B" }}>Create a new class record.</p>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button
            style={{ ...submitBtn, background: "#E0F2FE", color: "#0C4A6E" }}
            onClick={() => navigate("/classes")}
            type="button"
          >
            Back to list
          </button>
          <button
            style={{ ...submitBtn, background: "#F3F4F6", color: "#1F2937" }}
            onClick={() => navigate("/dashboard")}
            type="button"
          >
            Dashboard
          </button>
        </div>
      </div>

      <div style={card}>
        <form onSubmit={SubmitForm} style={formSection}>
          <div style={field}>
            <label style={labelStyle} htmlFor="name">
              Name
            </label>
            <input
              id="name"
              value={userData.name}
              onChange={(e) => setUserData({ ...userData, name: e.target.value })}
              style={inputStyle}
              placeholder="Enter class name"
              required
            />
          </div>

          <div style={field}>
            <label style={labelStyle} htmlFor="className">
              Class
            </label>
            <input
              id="className"
              value={userData.className}
              onChange={(e) => setUserData({ ...userData, className: e.target.value })}
              style={inputStyle}
              placeholder="e.g., 10th Grade"
              required
            />
          </div>

          <div style={field}>
            <label style={labelStyle} htmlFor="age">
              Age
            </label>
            <input
              id="age"
              value={userData.age}
              onChange={(e) => setUserData({ ...userData, age: e.target.value })}
              style={inputStyle}
              placeholder="e.g., 15"
              required
            />
          </div>

          <button type="submit" style={submitBtn} disabled={saving}>
            {saving ? "Saving..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}
