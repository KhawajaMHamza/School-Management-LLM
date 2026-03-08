import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore/lite";
import { db } from "../../../config/firebase";
import {
  pageWrapper,
  pageTitle,
  card,
  tableWrapper,
  tableHeader,
  tableRow,
  tableCell,
  addBtn,
  editBtn,
  deleteBtn,
} from "../../../styles/common";

const headerRow = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: 16,
  marginBottom: 20,
};

export default function ClassList() {
  const navigate = useNavigate();
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadClasses = async () => {
    setLoading(true);
    try {
      const snapshot = await getDocs(collection(db, "classes"));
      const list = [];
      snapshot.forEach((doc) => list.push({ id: doc.id, ...doc.data() }));
      setClasses(list);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClasses();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "classes", id));
      loadClasses();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={pageWrapper}>
      <div style={headerRow}>
        <div>
          <h1 style={pageTitle}>Class List</h1>
          <p style={{ color: "#64748B" }}>Manage your class records.</p>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={addBtn} onClick={() => navigate("/classes/add")}>Add Class</button>
          <button
            style={{
              ...editBtn,
              backgroundColor: "#E0F2FE",
              color: "#0C4A6E",
            }}
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </div>

      <div style={tableWrapper}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {['Name', 'Class', 'Age', 'Actions'].map((col) => (
                <th key={col} style={{ ...tableCell, ...tableHeader, padding: '14px 16px' }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} style={{ ...tableCell, textAlign: 'center', padding: '40px 16px', color: '#64748B' }}>
                  Loading classes...
                </td>
              </tr>
            ) : classes.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ ...tableCell, textAlign: 'center', padding: '40px 16px', color: '#64748B' }}>
                  No classes found.
                </td>
              </tr>
            ) : (
              classes.map((cls, idx) => (
                <tr key={cls.id} style={tableRow(idx)}>
                  <td style={tableCell}>{cls.name || "-"}</td>
                  <td style={tableCell}>{cls.className || "-"}</td>
                  <td style={tableCell}>{cls.age ?? "-"}</td>
                  <td style={{ ...tableCell, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                    <button style={deleteBtn} onClick={() => handleDelete(cls.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
