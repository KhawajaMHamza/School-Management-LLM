import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdPeople, MdSearch, MdEdit, MdDelete } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";
import { collection, getDocs, deleteDoc, doc, query, orderBy } from "firebase/firestore";
import { db } from "../../../config/firebase";
import { toast } from "react-hot-toast";
import {
  pageWrapper,
  pageTitle,
  inputStyle,
  labelStyle,
  tableWrapper,
  tableHeader,
  tableRow,
  tableCell,
  editBtn,
  deleteBtn,
  addBtn,
  searchInput,
  badge,
} from "../../../styles/common";

const skeletonRow = {
  height: "18px",
  backgroundColor: "#F3F4F6",
  borderRadius: "8px",
  animation: "pulse 1.5s ease-in-out infinite",
};

const modalOverlay = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.35)",
  zIndex: 200,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const modalCard = {
  width: 360,
  backgroundColor: "#fff",
  borderRadius: 16,
  padding: 24,
  boxShadow: "0 14px 30px rgba(0,0,0,0.15)",
  zIndex: 201,
};

const modalTitle = {
  fontSize: 18,
  fontWeight: 700,
  marginBottom: 12,
};

const modalActions = {
  display: "flex",
  justifyContent: "flex-end",
  gap: 10,
  marginTop: 18,
};

const actionBtn = (color, bg) => ({
  border: "none",
  padding: "10px 16px",
  borderRadius: 10,
  cursor: "pointer",
  fontWeight: 600,
  backgroundColor: bg,
  color,
});

const TableHeader = ({ columns }) => (
  <thead>
    <tr>
      {columns.map((col) => (
        <th key={col} style={{ ...tableCell, ...tableHeader }}>
          {col}
        </th>
      ))}
    </tr>
  </thead>
);

export default function StudentsList() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterClass, setFilterClass] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [showDelete, setShowDelete] = useState(false);

  const loadStudents = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(query(collection(db, "students"), orderBy("createdAt", "desc")));
      setStudents(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (error) {
      console.error(error);
      toast.error("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const filteredStudents = useMemo(() => {
    const term = search.trim().toLowerCase();
    return students
      .filter((s) => {
        if (filterClass && s.className !== filterClass) return false;
        if (!term) return true;
        return (
          (s.fullName || "").toLowerCase().includes(term) ||
          (s.rollNo || "").toString().toLowerCase().includes(term)
        );
      })
      .slice(0, 100);
  }, [students, search, filterClass]);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteDoc(doc(db, "students", deleteId));
      toast.success("Student deleted");
      loadStudents();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete student");
    } finally {
      setShowDelete(false);
      setDeleteId(null);
    }
  };

  const classes = useMemo(() => {
    const unique = Array.from(new Set(students.map((s) => s.className).filter(Boolean)));
    return unique.sort();
  }, [students]);

  return (
    <div style={pageWrapper}>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 style={pageTitle}>Students</h1>
          <p style={{ color: "#64748B" }}>Manage student records and profiles.</p>
        </div>
        <button style={addBtn} onClick={() => navigate("/students/edit")}>Add Student</button>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <MdSearch size={20} color="#64748B" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or roll no"
            style={searchInput}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <label style={{ ...labelStyle, marginBottom: 0 }}>Class</label>
          <select
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
            style={inputStyle}
          >
            <option value="">All classes</option>
            {classes.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div style={tableWrapper}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <TableHeader columns={["#", "Name", "Father", "Class", "Roll No", "Phone", "Status", "Actions"]} />
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, idx) => (
                <tr key={idx} style={tableRow(idx)}>
                  <td style={tableCell} colSpan={8}>
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: "#F3F4F6" }} />
                      <div style={{ flex: 1 }}>
                        <div style={skeletonRow} />
                      </div>
                    </div>
                  </td>
                </tr>
              ))
            ) : filteredStudents.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ ...tableCell, padding: "40px 16px", textAlign: "center", color: "#9CA3AF" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                    <MdPeople size={48} color="#9CA3AF" />
                    <div style={{ fontSize: 18, fontWeight: 600 }}>No students yet</div>
                    <div>Click "Add Student" to create a new record.</div>
                  </div>
                </td>
              </tr>
            ) : (
              filteredStudents.map((student, idx) => (
                <tr key={student.id} style={tableRow(idx)}>
                  <td style={tableCell}>{idx + 1}</td>
                  <td style={tableCell}>{student.fullName || "-"}</td>
                  <td style={tableCell}>{student.fatherName || "-"}</td>
                  <td style={tableCell}>{student.className || "-"}</td>
                  <td style={tableCell}>{student.rollNo || "-"}</td>
                  <td style={tableCell}>{student.phone || "-"}</td>
                  <td style={tableCell}>
                    <span style={badge("#10B981")}>Active</span>
                  </td>
                  <td style={tableCell}>
                    <button
                      style={editBtn}
                      onClick={() => navigate(`/students/edit/${student.id}`)}
                    >
                      <MdEdit size={16} />
                    </button>
                    <button
                      style={deleteBtn}
                      onClick={() => {
                        setDeleteId(student.id);
                        setShowDelete(true);
                      }}
                    >
                      <MdDelete size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {showDelete && (
          <motion.div
            style={modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              style={modalCard}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <div style={modalTitle}>Confirm delete</div>
              <div>Are you sure you want to delete this student? This action cannot be undone.</div>
              <div style={modalActions}>
                <button style={actionBtn("#374151", "#F3F4F6")} onClick={() => setShowDelete(false)}>
                  Cancel
                </button>
                <button style={actionBtn("#ffffff", "#EF4444")} onClick={handleDelete}>
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// add pulse keyframes if missing
const ensurePulseKeyframes = () => {
  if (typeof document === "undefined") return;
  if (document.getElementById("pulse-keyframes")) return;

  const style = document.createElement("style");
  style.id = "pulse-keyframes";
  style.textContent = `@keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }`;
  document.head.appendChild(style);
};

ensurePulseKeyframes();
