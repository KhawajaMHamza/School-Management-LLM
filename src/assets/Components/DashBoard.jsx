import React, { useEffect, useState } from "react";
import { MdPeople, MdPerson, MdClass, MdMenuBook } from "react-icons/md";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "../../config/firebase";
import { toast } from "react-hot-toast";
import {
  pageWrapper,
  pageTitle,
  card,
  tableWrapper,
  tableHeader,
  tableRow,
  tableCell,
  badge,
} from "../../styles/common";

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "20px",
  marginBottom: "32px",
};

const statCard = (borderColor) => ({
  backgroundColor: "#ffffff",
  borderRadius: "16px",
  padding: "20px 24px",
  boxShadow: "0 2px 15px rgba(0,0,0,0.06)",
  borderLeft: `4px solid ${borderColor}`,
  display: "flex",
  alignItems: "center",
  gap: "16px",
});

const iconBox = (bgColor, color) => ({
  width: "52px",
  height: "52px",
  borderRadius: "12px",
  backgroundColor: bgColor,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "24px",
  color,
  flexShrink: 0,
});

const statInfo = {
  display: "flex",
  flexDirection: "column",
};

const statNumber = {
  fontSize: "28px",
  fontWeight: "700",
  color: "#0F172A",
  lineHeight: 1,
};

const statLabel = {
  fontSize: "13px",
  color: "#64748B",
  marginTop: "4px",
};

export default function FlowbiteDashboard() {
  const [loading, setLoading] = useState(true);
  const [studentCount, setStudentCount] = useState(0);
  const [teacherCount, setTeacherCount] = useState(0);
  const [classCount, setClassCount] = useState(0);
  const [subjectCount, setSubjectCount] = useState(0);
  const [recentStudents, setRecentStudents] = useState([]);
  const [recentTeachers, setRecentTeachers] = useState([]);

  useEffect(() => {
    ensureSpinKeyframes();

    const loadData = async () => {
      setLoading(true);
      try {
        const snapStudents = await getDocs(collection(db, "students"));
        setStudentCount(snapStudents.size);

        const snapTeachers = await getDocs(collection(db, "teachers"));
        setTeacherCount(snapTeachers.size);

        const snapClasses = await getDocs(collection(db, "classes"));
        setClassCount(snapClasses.size);

        const snapSubjects = await getDocs(collection(db, "subjects"));
        setSubjectCount(snapSubjects.size);

        const recentStudentsSnap = await getDocs(
          query(collection(db, "students"), orderBy("createdAt", "desc"), limit(5))
        );
        setRecentStudents(
          recentStudentsSnap.docs.map((d) => ({ id: d.id, ...d.data() }))
        );

        const recentTeachersSnap = await getDocs(
          query(collection(db, "teachers"), orderBy("createdAt", "desc"), limit(5))
        );
        setRecentTeachers(
          recentTeachersSnap.docs.map((d) => ({ id: d.id, ...d.data() }))
        );
      } catch (error) {
        toast.error("Failed to load dashboard data");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div style={{ ...pageWrapper, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              height: 52,
              width: 52,
              borderRadius: 9999,
              border: "4px solid rgba(79,70,229,0.4)",
              borderTopColor: "rgba(79,70,229,1)",
              animation: "spin 1s linear infinite",
              margin: "0 auto",
            }}
          />
          <p style={{ marginTop: 16, color: "#64748B" }}>Loading dashboard�</p>
        </div>
      </div>
    );
  }

  return (
    <div style={pageWrapper}>
      <h1 style={pageTitle}>Dashboard</h1>

      <div style={statsGrid}>
        <div style={statCard("#3B82F6")}> 
          <div style={iconBox("#EFF6FF", "#3B82F6")}>
            <MdPeople />
          </div>
          <div style={statInfo}>
            <span style={statNumber}>{studentCount}</span>
            <span style={statLabel}>Total Students</span>
          </div>
        </div>

        <div style={statCard("#4F46E5")}> 
          <div style={iconBox("#EEF2FF", "#4F46E5")}>
            <MdPerson />
          </div>
          <div style={statInfo}>
            <span style={statNumber}>{teacherCount}</span>
            <span style={statLabel}>Total Teachers</span>
          </div>
        </div>

        <div style={statCard("#10B981")}> 
          <div style={iconBox("#ECFDF5", "#10B981")}>
            <MdClass />
          </div>
          <div style={statInfo}>
            <span style={statNumber}>{classCount}</span>
            <span style={statLabel}>Total Classes</span>
          </div>
        </div>

        <div style={statCard("#F59E0B")}> 
          <div style={iconBox("#FFFBEB", "#F59E0B")}>
            <MdMenuBook />
          </div>
          <div style={statInfo}>
            <span style={statNumber}>{subjectCount}</span>
            <span style={statLabel}>Total Subjects</span>
          </div>
        </div>
      </div>

      <div style={tableWrapper}>
        <div style={tableHeader}>Recent Students</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {['Name', 'Class', 'Roll No', 'Status'].map((col) => (
                <th key={col} style={{ ...tableCell, fontWeight: 700, padding: '14px 16px' }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentStudents.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ ...tableCell, textAlign: 'center', padding: '28px 16px' }}>
                  No students yet.
                </td>
              </tr>
            ) : (
              recentStudents.map((student, idx) => (
                <tr key={student.id} style={tableRow(idx)}>
                  <td style={tableCell}>{student.fullName || student.name || "�"}</td>
                  <td style={tableCell}>{student.className || student.class || "�"}</td>
                  <td style={tableCell}>{student.rollNo || "�"}</td>
                  <td style={tableCell}>
                    <span style={badge("#10B981")}>Active</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={tableWrapper}>
        <div style={tableHeader}>Recent Teachers</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {['Name', 'Subject', 'Phone'].map((col) => (
                <th key={col} style={{ ...tableCell, fontWeight: 700, padding: '14px 16px' }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentTeachers.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ ...tableCell, textAlign: 'center', padding: '28px 16px' }}>
                  No teachers yet.
                </td>
              </tr>
            ) : (
              recentTeachers.map((teacher, idx) => (
                <tr key={teacher.id} style={tableRow(idx)}>
                  <td style={tableCell}>{teacher.fullName || teacher.name || "�"}</td>
                  <td style={tableCell}>{teacher.subject || "�"}</td>
                  <td style={tableCell}>{teacher.phone || "�"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Add keyframes to support spinner animation
// Avoid accessing cssRules directly (can throw if stylesheet is cross-origin)
const ensureSpinKeyframes = () => {
  if (typeof document === "undefined") return;
  if (document.getElementById("spin-keyframes")) return;
  const style = document.createElement("style");
  style.id = "spin-keyframes";
  style.textContent = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
  document.head.appendChild(style);
};

ensureSpinKeyframes();
