import React from "react";
import { useNavigate } from "react-router-dom";
import { pageWrapper, pageTitle, card, tableWrapper, tableHeader, tableRow, tableCell, addBtn } from "../../../styles/common";

const ExamSchedule = () => {
    const exams = [
        { className: "Class 1", subject: "Mathematics", date: "10-Mar-2026", time: "9:00 AM - 11:00 AM" },
        { className: "Class 1", subject: "English", date: "12-Mar-2026", time: "9:00 AM - 11:00 AM" },
        { className: "Class 2", subject: "Science", date: "11-Mar-2026", time: "9:00 AM - 11:00 AM" },
        { className: "Class 2", subject: "Urdu", date: "13-Mar-2026", time: "9:00 AM - 11:00 AM" },
        { className: "Class 3", subject: "Mathematics", date: "14-Mar-2026", time: "9:00 AM - 11:00 AM" },
        { className: "Class 4", subject: "Social Studies", date: "15-Mar-2026", time: "9:00 AM - 11:00 AM" },
        { className: "Class 5", subject: "Science", date: "16-Mar-2026", time: "9:00 AM - 11:00 AM" },
        { className: "Class 6", subject: "Mathematics", date: "17-Mar-2026", time: "9:00 AM - 11:00 AM" },
        { className: "Class 7", subject: "English", date: "18-Mar-2026", time: "9:00 AM - 11:00 AM" },
        { className: "Matric (Class 10)", subject: "Physics", date: "20-Mar-2026", time: "9:00 AM - 12:00 PM" },
    ];

    const navigate = useNavigate();
    return (
        <>
            <div style={pageWrapper}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 16 }}>
                <h1 style={pageTitle}>Exam Schedule</h1>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <button style={addBtn} onClick={() => navigate("/exam/results")}>Results</button>
                  <button style={{ ...addBtn, backgroundColor: "#6b7280" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
                </div>
              </div>

              <div style={card}>
                <p style={{ margin: 0, color: "#334155", marginBottom: 16 }}>Class-wise exam timings for the current session.</p>

                <div style={tableWrapper}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr>
                        <th style={tableHeader}>Class</th>
                        <th style={tableHeader}>Subject</th>
                        <th style={tableHeader}>Date</th>
                        <th style={tableHeader}>Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {exams.map((exam, index) => (
                        <tr key={index} style={tableRow(index)}>
                          <td style={{ ...tableCell, fontWeight: 600, color: "#1D4ED8" }}>{exam.className}</td>
                          <td style={tableCell}>{exam.subject}</td>
                          <td style={tableCell}>{exam.date}</td>
                          <td style={tableCell}>{exam.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
        </>
    );
};

export default ExamSchedule