import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore/lite";
import { db } from "../../../config/firebase";
import { pageWrapper, pageTitle, card, tableWrapper, tableHeader, tableRow, tableCell, deleteBtn, addBtn } from "../../../styles/common";

const TeacherList = () => {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTeachers();
  }, []);

  const getTeachers = async () => {
    try {
      setLoading(true);
      const teachersData = await getDocs(collection(db, "teachers"));
      const teachersList = [];
      teachersData.forEach((doc) => {
        teachersList.push({ id: doc.id, ...doc.data() });
      });
      setTeachers(teachersList);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteTeacher = async (id) => {
    await deleteDoc(doc(db, "teachers", id));
    getTeachers();
  };

  return (
    <div style={pageWrapper}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 16 }}>
        <h1 style={pageTitle}>Teachers</h1>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={addBtn} onClick={() => navigate("/teacher/add")}>Add Teacher</button>
          <button style={{ ...addBtn, backgroundColor: "#6b7280" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
        </div>
      </div>

      <div style={card}>
        <div style={tableWrapper}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...tableHeader, width: "25%" }}>Name</th>
                <th style={{ ...tableHeader, width: "10%" }}>Class</th>
                <th style={{ ...tableHeader, width: "20%" }}>Email</th>
                <th style={{ ...tableHeader, width: "15%" }}>Subject</th>
                <th style={{ ...tableHeader, width: "10%" }}>Qualification</th>
                <th style={{ ...tableHeader, width: "10%" }}>Experience</th>
                <th style={{ ...tableHeader, width: "10%" }}>Gender</th>
                <th style={{ ...tableHeader, width: "10%" }}></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} style={{ ...tableCell, textAlign: "center", padding: "24px" }}>
                    Loading...
                  </td>
                </tr>
              ) : teachers.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ ...tableCell, textAlign: "center", padding: "24px" }}>
                    No teachers found.
                  </td>
                </tr>
              ) : (
                teachers.map((teacher, index) => (
                  <tr key={teacher.id} style={tableRow(index)}>
                    <td style={{ ...tableCell, fontWeight: 600 }}>
                      {teacher.firstName} {teacher.lastName}
                    </td>
                    <td style={tableCell}>{teacher.className || "-"}</td>
                    <td style={tableCell}>{teacher.email || "-"}</td>
                    <td style={tableCell}>{teacher.subject || "-"}</td>
                    <td style={tableCell}>{teacher.qualification || "-"}</td>
                    <td style={tableCell}>{teacher.experience || "-"}</td>
                    <td style={tableCell}>{teacher.gender || "-"}</td>
                    <td style={{ ...tableCell, textAlign: "right" }}>
                      <button style={deleteBtn} onClick={() => deleteTeacher(teacher.id)}>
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
    </div>
  );
};

export default TeacherList;
