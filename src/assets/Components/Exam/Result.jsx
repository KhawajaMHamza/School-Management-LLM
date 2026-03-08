import React from "react";
import { useNavigate } from "react-router-dom";
import { pageWrapper, pageTitle, card, tableWrapper, tableHeader, tableRow, tableCell, addBtn } from "../../../styles/common";

const Result = () => {
    const results = [
        {
            className: "Class 1",
            studentName: "Ali Khan",
            subjects: [
                { name: "Mathematics", marks: 85 },
                { name: "English", marks: 78 },
                { name: "Science", marks: 92 },
            ],
        },
        {
            className: "Class 2",
            studentName: "Sara Ahmed",
            subjects: [
                { name: "Mathematics", marks: 92 },
                { name: "English", marks: 96 },
                { name: "Science", marks: 87 },
            ],
        },
        {
            className: "Class 3",
            studentName: "Hamza Ali",
            subjects: [
                { name: "Mathematics", marks: 55 },
                { name: "English", marks: 60 },
                { name: "Science", marks: 45 },
            ],
        },
         {
            className: "Class 4",
            studentName: "Ayesha Khan",
            subjects: [
                { name: "Mathematics", marks: 95 },
                { name: "English", marks: 80 },
                { name: "Science", marks: 89 },
            ],
        },
         {
           className: "Class 5",
            studentName: "Bisma Waseem",
            subjects: [
                { name: "Mathematics", marks: 75 },
                { name: "English", marks: 80 },
                { name: "Science", marks: 72 },
            ],
        },
        {
            className: "Class 6",
            studentName: "Fatima Zehra",
            subjects: [
                { name: "Mathematics", marks: 69 },
                { name: "English", marks: 82 },
                { name: "Science", marks: 71 },
            ],
        },
        {
            className: "Class 7",
            studentName: "Javeria Arshad",
            subjects: [
                { name: "Mathematics", marks: 89 },
                { name: "English", marks: 75 },
                { name: "Science", marks: 70 },
            ],
        },
        {
            className: "Class 8",
            studentName: "Maryum Atif",
            subjects: [
                { name: "Mathematics", marks: 91 },
                { name: "English", marks: 73 },
                { name: "Science", marks: 81 },
            ],
        },
        {
            className: "Class 9",
            studentName: "Hooria Rameen",
            subjects: [
                { name: "Mathematics", marks: 80 },
                { name: "English", marks: 85 },
                { name: "Science", marks: 81 },
            ],
        },
        {
            className: "Class 10",
            studentName: "Hamna Amir",
            subjects: [
                { name: "Mathematics", marks: 91 },
                { name: "English", marks: 75 },
                { name: "Science", marks: 80 },
            ],
        },
    ];

    const calculateTotal = (subjects) =>
        subjects.reduce((acc, s) => acc + s.marks, 0);

    const calculatePercentage = (total, subjects) =>
        ((total / (subjects.length * 100)) * 100).toFixed(2);

    const calculateGrade = (percentage) => {
        if (percentage >= 90) return "A+";
        if (percentage >= 80) return "A";
        if (percentage >= 70) return "B";
        if (percentage >= 60) return "C";
        return "F";
    };

    const navigate = useNavigate();
    return (
        <>
            <div style={pageWrapper}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 16 }}>
                <h1 style={pageTitle}>Results</h1>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <button style={addBtn} onClick={() => navigate("/exam/schedule")}>Exam Schedule</button>
                  <button style={{ ...addBtn, backgroundColor: "#6b7280" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
                </div>
              </div>

              <div style={card}>
                <p style={{ margin: 0, color: "#334155", marginBottom: 16 }}>View results for all students.</p>
                <div style={tableWrapper}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr>
                        <th style={tableHeader}>Class</th>
                        <th style={tableHeader}>Student Name</th>
                        <th style={tableHeader}>Total</th>
                        <th style={tableHeader}>Percentage</th>
                        <th style={tableHeader}>Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((result, index) => {
                        const total = calculateTotal(result.subjects);
                        const percentage = calculatePercentage(total, result.subjects);
                        const grade = calculateGrade(percentage);

                        return (
                          <tr key={index} style={tableRow(index)}>
                            <td style={tableCell}>{result.className}</td>
                            <td style={tableCell}>{result.studentName}</td>
                            <td style={{ ...tableCell, fontWeight: 600, color: "#1D4ED8" }}>{total}</td>
                            <td style={{ ...tableCell, fontWeight: 600, color: "#1D4ED8" }}>{percentage}%</td>
                            <td style={{ ...tableCell, fontWeight: 600, color: "#1D4ED8" }}>{grade}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
        </>
    );
};

export default Result;