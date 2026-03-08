import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  doc,
  updateDoc,
  addDoc,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { db } from "../../../config/firebase";
import { pageWrapper, pageTitle, card, inputStyle, labelStyle, submitBtn } from "../../../styles/common";

const CLASSES = ["Nursery", "KG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
const SECTIONS = ["A", "B", "C", "D"];

const headerRow = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  marginBottom: 18,
  flexWrap: "wrap",
};

const tableWrapperStyle = {
  width: "100%",
  overflowX: "auto",
  borderRadius: 16,
  border: "1px solid #E5E7EB",
  boxShadow: "0 2px 15px rgba(0,0,0,0.06)",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: 14,
};

const thStyle = {
  padding: "14px 16px",
  textAlign: "left",
  fontWeight: 700,
  color: "#0F172A",
  borderBottom: "1px solid #E5E7EB",
};

const tdStyle = {
  padding: "12px 16px",
  borderBottom: "1px solid #F3F4F6",
  color: "#334155",
};

export default function StudentTransfer() {
  const navigate = useNavigate();
  const location = useLocation();
  const preloaded = location.state?.student;

  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(preloaded?.id || "");
  const [fromClass, setFromClass] = useState(preloaded?.class || "");
  const [fromSec, setFromSec] = useState(preloaded?.section || "");
  const [toClass, setToClass] = useState("");
  const [toSec, setToSec] = useState("");
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");

  const [logs, setLogs] = useState([]);
  const [logLoad, setLogLoad] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "students"), where("status", "==", "active"), orderBy("name"));
    return onSnapshot(q, (snap) => {
      setStudents(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  }, []);

  useEffect(() => {
    const q = query(collection(db, "transfers"), orderBy("transferredAt", "desc"));
    return onSnapshot(q, (snap) => {
      setLogs(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLogLoad(false);
    });
  }, []);

  const handleStudentChange = (id) => {
    setSelected(id);
    const s = students.find((s) => s.id === id);
    if (s) {
      setFromClass(s.class || "");
      setFromSec(s.section || "");
    } else {
      setFromClass("");
      setFromSec("");
    }
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    if (!selected || !toClass) {
      return alert("Please select a student and a target class.");
    }
    if (selected && toClass === fromClass && toSec === fromSec) {
      return alert("Target class/section is the same as current.");
    }

    setSaving(true);
    try {
      const student = students.find((s) => s.id === selected);

      await addDoc(collection(db, "transfers"), {
        studentId: selected,
        studentName: student?.name || "",
        fromClass,
        fromSection: fromSec,
        toClass,
        toSection: toSec,
        reason,
        transferredAt: serverTimestamp(),
      });

      await updateDoc(doc(db, "students", selected), {
        class: toClass,
        section: toSec,
        updatedAt: serverTimestamp(),
      });

      setSuccess(`${student?.name} transferred to Class ${toClass} ${toSec} successfully.`);
      setSelected("");
      setFromClass("");
      setFromSec("");
      setToClass("");
      setToSec("");
      setReason("");
    } catch (err) {
      alert("Transfer failed: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={pageWrapper}>
      <div style={headerRow}>
        <button
          style={{
            padding: "10px",
            borderRadius: 12,
            border: "1px solid #E5E7EB",
            backgroundColor: "#F3F4F6",
            cursor: "pointer",
          }}
          onClick={() => navigate("/students")}
          type="button"
        >
          ? Back
        </button>
        <div>
          <h1 style={pageTitle}>Student Transfer</h1>
          <p style={{ color: "#64748B" }}>Move students between classes and sections.</p>
        </div>
      </div>

      {success && (
        <div
          style={{
            marginBottom: 18,
            padding: 14,
            backgroundColor: "#ECFDF5",
            border: "1px solid #D1FAE5",
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: "#065F46",
            fontWeight: 600,
          }}
        >
          ? {success}
        </div>
      )}

      <div style={{ ...card, marginBottom: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Transfer Details</h2>
        <form onSubmit={handleTransfer} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label style={labelStyle}>Select Student *</label>
              <select
                value={selected}
                onChange={(e) => handleStudentChange(e.target.value)}
                style={inputStyle}
              >
                <option value="">— Choose a student —</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — Class {s.class} {s.section} (Roll: {s.rollNo})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={labelStyle}>Current Class</label>
                <input
                  readOnly
                  value={fromClass ? `Class ${fromClass} ${fromSec}` : ""}
                  style={{
                    ...inputStyle,
                    backgroundColor: "#F3F4F6",
                    color: "#64748B",
                    cursor: "not-allowed",
                  }}
                  placeholder="Auto-filled"
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={labelStyle}>Transfer To Class *</label>
                <select value={toClass} onChange={(e) => setToClass(e.target.value)} style={inputStyle}>
                  <option value="">Select class</option>
                  {CLASSES.map((c) => (
                    <option key={c} value={c}>
                      Class {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={labelStyle}>Transfer To Section</label>
                <select value={toSec} onChange={(e) => setToSec(e.target.value)} style={inputStyle}>
                  <option value="">Select section</option>
                  {SECTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={labelStyle}>Reason (optional)</label>
                <input
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  style={inputStyle}
                  placeholder="e.g. Promotion, request"
                />
              </div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
            <button
              type="button"
              onClick={() => navigate("/students")}
              style={{
                padding: "10px 18px",
                borderRadius: 12,
                border: "1px solid #E5E7EB",
                backgroundColor: "#F3F4F6",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button type="submit" style={submitBtn} disabled={saving}>
              {saving ? "Transferring..." : "Transfer Student"}
            </button>
          </div>
        </form>
      </div>

      <div style={card}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Transfer History</h2>
        {logLoad ? (
          <div style={{ display: "flex", justifyContent: "center", padding: 28 }}>
            <div
              style={{
                width: 24,
                height: 24,
                border: "3px solid rgba(59, 130, 246, 0.4)",
                borderTopColor: "rgba(59, 130, 246, 1)",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
              }}
            />
          </div>
        ) : logs.length === 0 ? (
          <p style={{ textAlign: "center", color: "#64748B", padding: 18 }}>
            No transfers recorded yet.
          </p>
        ) : (
          <div style={tableWrapperStyle}>
            <table style={tableStyle}>
              <thead style={{ backgroundColor: "#EFF6FF" }}>
                <tr>
                  {['#', 'Student', 'From', 'To', 'Reason', 'Date', 'Status'].map((h) => (
                    <th key={h} style={thStyle}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {logs.map((t, i) => (
                  <tr key={t.id} style={{ backgroundColor: i % 2 === 0 ? "#FFFFFF" : "#F8FAFC" }}>
                    <td style={tdStyle}>{i + 1}</td>
                    <td style={tdStyle}>{t.studentName}</td>
                    <td style={tdStyle}>{t.fromClass} {t.fromSection}</td>
                    <td style={tdStyle}>{t.toClass} {t.toSection}</td>
                    <td style={tdStyle}>{t.reason || "—"}</td>
                    <td style={tdStyle}>
                      {t.transferredAt?.toDate ? t.transferredAt.toDate().toLocaleDateString() : "—"}
                    </td>
                    <td style={tdStyle}>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "4px 10px",
                          borderRadius: 999,
                          backgroundColor: "#DCFCE7",
                          color: "#166534",
                          fontSize: 12,
                          fontWeight: 700,
                        }}
                      >
                        Transferred
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
