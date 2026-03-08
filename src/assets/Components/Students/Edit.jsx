import React, { useEffect, useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { collection, addDoc, doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../../config/firebase";
import { pageWrapper, pageTitle, card, inputStyle, labelStyle, submitBtn } from "../../../styles/common";

const formGrid = {
  display: "flex",
  flexWrap: "wrap",
  gap: 16,
};

const fieldWrapper = {
  flex: "1 1 260px",
  minWidth: 260,
  display: "flex",
  flexDirection: "column",
  gap: 6,
};

const errorText = {
  color: "#DC2626",
  fontSize: 13,
  marginTop: 6,
};

export default function StudentEdit() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const existingStudent = location.state?.student;
  const id = params.id || existingStudent?.id;

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    fullName: "",
    fatherName: "",
    motherName: "",
    className: "",
    section: "",
    rollNo: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    address: "",
    city: "",
    phone: "",
    emergencyContact: "",
    email: "",
    profilePhoto: "",
  });

  useEffect(() => {
    const loadStudent = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const docRef = doc(db, "students", id);
        const snapshot = await getDoc(docRef);
        if (snapshot.exists()) {
          const data = snapshot.data();
          setForm({
            fullName: data.fullName || "",
            fatherName: data.fatherName || "",
            motherName: data.motherName || "",
            className: data.className || "",
            section: data.section || "",
            rollNo: data.rollNo || "",
            dob: data.dob || "",
            gender: data.gender || "",
            bloodGroup: data.bloodGroup || "",
            address: data.address || "",
            city: data.city || "",
            phone: data.phone || "",
            emergencyContact: data.emergencyContact || "",
            email: data.email || "",
            profilePhoto: data.profilePhoto || "",
          });
        }
      } catch (err) {
        toast.error("Failed to load student");
      } finally {
        setLoading(false);
      }
    };

    if (existingStudent && !id) {
      setForm({
        fullName: existingStudent.fullName || "",
        fatherName: existingStudent.fatherName || "",
        motherName: existingStudent.motherName || "",
        className: existingStudent.className || "",
        section: existingStudent.section || "",
        rollNo: existingStudent.rollNo || "",
        dob: existingStudent.dob || "",
        gender: existingStudent.gender || "",
        bloodGroup: existingStudent.bloodGroup || "",
        address: existingStudent.address || "",
        city: existingStudent.city || "",
        phone: existingStudent.phone || "",
        emergencyContact: existingStudent.emergencyContact || "",
        email: existingStudent.email || "",
        profilePhoto: existingStudent.profilePhoto || "",
      });
    }

    loadStudent();
  }, [id, existingStudent]);

  const handleChange = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    const required = [
      { key: "fullName", label: "Full Name" },
      { key: "fatherName", label: "Father Name" },
      { key: "motherName", label: "Mother Name" },
      { key: "className", label: "Class" },
      { key: "rollNo", label: "Roll No" },
      { key: "gender", label: "Gender" },
      { key: "dob", label: "Date of Birth" },
      { key: "bloodGroup", label: "Blood Group" },
      { key: "address", label: "Address" },
      { key: "city", label: "City" },
      { key: "phone", label: "Phone" },
      { key: "emergencyContact", label: "Emergency Contact" },
      { key: "email", label: "Email" },
    ];

    const nextErrors = {};
    required.forEach((field) => {
      if (!form[field.key]?.toString().trim()) {
        nextErrors[field.key] = `${field.label} is required.`;
      }
    });

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (form.phone && !/^\+?[0-9]{7,15}$/.test(form.phone.replace(/\s+/g, ""))) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (form.profilePhoto && !/^https?:\/\//.test(form.profilePhoto)) {
      nextErrors.profilePhoto = "Profile photo must be a valid URL.";
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSaving(true);

    try {
      if (id) {
        await updateDoc(doc(db, "students", id), { ...form, updatedAt: new Date() });
        toast.success("Student updated successfully");
      } else {
        await addDoc(collection(db, "students"), { ...form, createdAt: new Date() });
        toast.success("Student added successfully");
      }
      navigate("/students");
    } catch (err) {
      toast.error("Failed to save student");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              border: "4px solid rgba(59, 130, 246, 0.3)",
              borderTopColor: "rgba(59, 130, 246, 1)",
              animation: "spin 1s linear infinite",
              margin: "0 auto",
            }}
          />
          <p style={{ marginTop: 16, color: "#4B5563" }}>Loading student...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={pageWrapper}>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 20 }}>
        <div>
          <h1 style={pageTitle}>{id ? "Edit Student" : "Add Student"}</h1>
          <p style={{ color: "#64748B" }}>
            {id ? "Update student information." : "Add a new student to the system."}
          </p>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button
            style={{ ...submitBtn, background: "#E0F2FE", color: "#0C4A6E" }}
            type="button"
            onClick={() => navigate("/students")}
          >
            Back to list
          </button>
          <button
            style={{ ...submitBtn, background: "#F3F4F6", color: "#1F2937" }}
            type="button"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>
        </div>
      </div>

      <div style={card}>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Personal Information</h2>
            <p style={{ color: "#64748B", marginBottom: 16 }}>Keep details up to date.</p>
            <div style={formGrid}>
              <div style={fieldWrapper}>
                <label style={labelStyle}>Full Name</label>
                <input
                  value={form.fullName}
                  onChange={handleChange("fullName")}
                  style={{
                    ...inputStyle,
                    borderColor: errors.fullName ? "#DC2626" : "#E5E7EB",
                  }}
                  placeholder="e.g. Muhammad Ali"
                />
                {errors.fullName && <div style={errorText}>{errors.fullName}</div>}
              </div>

              <div style={fieldWrapper}>
                <label style={labelStyle}>Father Name</label>
                <input
                  value={form.fatherName}
                  onChange={handleChange("fatherName")}
                  style={{
                    ...inputStyle,
                    borderColor: errors.fatherName ? "#DC2626" : "#E5E7EB",
                  }}
                  placeholder="e.g. Ahmed Khan"
                />
                {errors.fatherName && <div style={errorText}>{errors.fatherName}</div>}
              </div>

              <div style={fieldWrapper}>
                <label style={labelStyle}>Mother Name</label>
                <input
                  value={form.motherName}
                  onChange={handleChange("motherName")}
                  style={{
                    ...inputStyle,
                    borderColor: errors.motherName ? "#DC2626" : "#E5E7EB",
                  }}
                  placeholder="e.g. Aisha Khan"
                />
                {errors.motherName && <div style={errorText}>{errors.motherName}</div>}
              </div>

              <div style={fieldWrapper}>
                <label style={labelStyle}>Class</label>
                <input
                  value={form.className}
                  onChange={handleChange("className")}
                  style={{
                    ...inputStyle,
                    borderColor: errors.className ? "#DC2626" : "#E5E7EB",
                  }}
                  placeholder="e.g. 10th Grade"
                />
                {errors.className && <div style={errorText}>{errors.className}</div>}
              </div>

              <div style={fieldWrapper}>
                <label style={labelStyle}>Section</label>
                <input
                  value={form.section}
                  onChange={handleChange("section")}
                  style={{ ...inputStyle, borderColor: "#E5E7EB" }}
                  placeholder="e.g. A"
                />
              </div>

              <div style={fieldWrapper}>
                <label style={labelStyle}>Roll No</label>
                <input
                  value={form.rollNo}
                  onChange={handleChange("rollNo")}
                  style={{
                    ...inputStyle,
                    borderColor: errors.rollNo ? "#DC2626" : "#E5E7EB",
                  }}
                  placeholder="e.g. 23"
                />
                {errors.rollNo && <div style={errorText}>{errors.rollNo}</div>}
              </div>

              <div style={fieldWrapper}>
                <label style={labelStyle}>Date of Birth</label>
                <input
                  type="date"
                  value={form.dob}
                  onChange={handleChange("dob")}
                  style={{
                    ...inputStyle,
                    borderColor: errors.dob ? "#DC2626" : "#E5E7EB",
                  }}
                />
                {errors.dob && <div style={errorText}>{errors.dob}</div>}
              </div>

              <div style={fieldWrapper}>
                <label style={labelStyle}>Gender</label>
                <select
                  value={form.gender}
                  onChange={handleChange("gender")}
                  style={{
                    ...inputStyle,
                    borderColor: errors.gender ? "#DC2626" : "#E5E7EB",
                    appearance: "none",
                  }}
                >
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                {errors.gender && <div style={errorText}>{errors.gender}</div>}
              </div>

              <div style={fieldWrapper}>
                <label style={labelStyle}>Blood Group</label>
                <input
                  value={form.bloodGroup}
                  onChange={handleChange("bloodGroup")}
                  style={{ ...inputStyle, borderColor: errors.bloodGroup ? "#DC2626" : "#E5E7EB" }}
                  placeholder="e.g. A+"
                />
                {errors.bloodGroup && <div style={errorText}>{errors.bloodGroup}</div>}
              </div>
            </div>

            <h2 style={{ fontSize: 18, fontWeight: 600, marginTop: 28, marginBottom: 10 }}>Contact Information</h2>
            <div style={formGrid}>
              <div style={fieldWrapper}>
                <label style={labelStyle}>Address</label>
                <input
                  value={form.address}
                  onChange={handleChange("address")}
                  style={{
                    ...inputStyle,
                    borderColor: errors.address ? "#DC2626" : "#E5E7EB",
                  }}
                  placeholder="Street address"
                />
                {errors.address && <div style={errorText}>{errors.address}</div>}
              </div>

              <div style={fieldWrapper}>
                <label style={labelStyle}>City</label>
                <input
                  value={form.city}
                  onChange={handleChange("city")}
                  style={{
                    ...inputStyle,
                    borderColor: errors.city ? "#DC2626" : "#E5E7EB",
                  }}
                  placeholder="City"
                />
                {errors.city && <div style={errorText}>{errors.city}</div>}
              </div>

              <div style={fieldWrapper}>
                <label style={labelStyle}>Phone</label>
                <input
                  value={form.phone}
                  onChange={handleChange("phone")}
                  style={{
                    ...inputStyle,
                    borderColor: errors.phone ? "#DC2626" : "#E5E7EB",
                  }}
                  placeholder="e.g. +1234567890"
                />
                {errors.phone && <div style={errorText}>{errors.phone}</div>}
              </div>

              <div style={fieldWrapper}>
                <label style={labelStyle}>Emergency Contact</label>
                <input
                  value={form.emergencyContact}
                  onChange={handleChange("emergencyContact")}
                  style={inputStyle}
                  placeholder="Optional"
                />
              </div>

              <div style={fieldWrapper}>
                <label style={labelStyle}>Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  style={{
                    ...inputStyle,
                    borderColor: errors.email ? "#DC2626" : "#E5E7EB",
                  }}
                  placeholder="user@example.com"
                />
                {errors.email && <div style={errorText}>{errors.email}</div>}
              </div>

              <div style={fieldWrapper}>
                <label style={labelStyle}>Profile Photo URL</label>
                <input
                  value={form.profilePhoto}
                  onChange={handleChange("profilePhoto")}
                  style={inputStyle}
                  placeholder="https://..."
                />
                {errors.profilePhoto && <div style={errorText}>{errors.profilePhoto}</div>}
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 20 }}>
              <button
                type="button"
                style={{ ...submitBtn, background: "#E0F2FE", color: "#0C4A6E" }}
                onClick={() => navigate("/students")}
              >
                Cancel
              </button>
              <button type="submit" style={submitBtn} disabled={saving}>
                {saving ? "Saving..." : id ? "Update Student" : "Add Student"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
