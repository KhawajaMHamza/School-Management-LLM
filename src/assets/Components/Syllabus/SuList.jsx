import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { db } from "../../../config/firebase";
import { toast } from "react-hot-toast";
import { pageWrapper, pageTitle, card, tableWrapper, tableHeader, tableRow, tableCell, deleteBtn, addBtn } from "../../../styles/common";

export default function SyllabusList() {
  const navigate = useNavigate();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchList = async () => {
    setLoading(true);
    try {
      const snapshot = await getDocs(collection(db, "syllabus"));
      setList(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error(err);
      toast.error("Failed to load syllabus");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const deleteItem = async (id) => {
    try {
      await deleteDoc(doc(db, "syllabus", id));
      toast.success("Deleted");
      fetchList();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed");
    }
  };

  return (
    <div style={pageWrapper}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 12, marginBottom: 24 }}>
        <h1 style={pageTitle}>Syllabus List</h1>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={addBtn} onClick={() => navigate("/syllabus/add")}>Add Syllabus</button>
          <button style={{ ...addBtn, backgroundColor: "#6b7280" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
        </div>
      </div>

      <div style={tableWrapper}>
        <div style={tableHeader}>Syllabus</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {['Subject', 'Class', 'Book', 'Actions'].map((col) => (
                <th key={col} style={{ ...tableCell, fontWeight: 700, padding: '14px 16px' }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} style={{ ...tableCell, textAlign: 'center', padding: '28px 16px' }}>
                  Loading...
                </td>
              </tr>
            ) : list.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ ...tableCell, textAlign: 'center', padding: '28px 16px', color: '#64748B' }}>
                  No entries yet.
                </td>
              </tr>
            ) : (
              list.map((item, idx) => (
                <tr key={item.id} style={tableRow(idx)}>
                  <td style={tableCell}>{item.subjectName}</td>
                  <td style={tableCell}>{item.className}</td>
                  <td style={tableCell}>{item.bookName}</td>
                  <td style={tableCell}>
                    <button style={deleteBtn} onClick={() => deleteItem(item.id)}>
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
