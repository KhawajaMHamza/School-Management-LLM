import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { db } from "../../../config/firebase";
import { toast } from "react-hot-toast";
import { pageWrapper, pageTitle, card, tableWrapper, tableHeader, tableRow, tableCell, deleteBtn, addBtn } from "../../../styles/common";

export default function SubjectList() {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSubjects = async () => {
    setLoading(true);
    try {
      const snapshot = await getDocs(collection(db, "subjects"));
      const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setSubjects(list);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load subjects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const deleteSubject = async (id) => {
    try {
      await deleteDoc(doc(db, "subjects", id));
      toast.success("Subject deleted");
      fetchSubjects();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete subject");
    }
  };

  return (
    <div style={pageWrapper}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 12, marginBottom: 24 }}>
        <h1 style={pageTitle}>Subjects List</h1>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={addBtn} onClick={() => navigate("/subjects/add")}>Add Subject</button>
          <button style={{ ...addBtn, backgroundColor: "#6b7280" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
        </div>
      </div>

      <div style={tableWrapper}>
        <div style={tableHeader}>Subjects</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {['Subject', 'Class', 'Group', 'Actions'].map((col) => (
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
            ) : subjects.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ ...tableCell, textAlign: 'center', padding: '28px 16px', color: '#64748B' }}>
                  No subjects yet.
                </td>
              </tr>
            ) : (
              subjects.map((subject, idx) => (
                <tr key={subject.id} style={tableRow(idx)}>
                  <td style={tableCell}>{subject.subjectName}</td>
                  <td style={tableCell}>{subject.className}</td>
                  <td style={tableCell}>{subject.group}</td>
                  <td style={tableCell}>
                    <button style={deleteBtn} onClick={() => deleteSubject(subject.id)}>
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
