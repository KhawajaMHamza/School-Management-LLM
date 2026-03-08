import React from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AuthProvider, useAuth } from "./context/AuthContext";

import MainLayout from "./assets/Components/Layout/MainLayout";
import Login from "./assets/Components/Login";
import Signup from "./assets/Components/Signup";
import FlowbiteDashboard from "./assets/Components/DashBoard";

import StudentsList from "./assets/Components/Students/List";
import StudentEdit from "./assets/Components/Students/Edit";
import StudentTransfer from "./assets/Components/Students/Transfer";

import TeacherList from "./assets/Components/Teacher/Tlist";
import TeacherAdd from "./assets/Components/Teacher/Add";
import TeacherAllocate from "./assets/Components/Teacher/Tallocation";

import SubjectList from "./assets/Components/Subject/Slist";
import SubjectEdit from "./assets/Components/Subject/Sedit";

import SchoolRegistration from "./assets/Components/School/Registration";

import SyllabusList from "./assets/Components/Syllabus/SuList";
import SyllabusAdd from "./assets/Components/Syllabus/SyllabusAdd";

import ClassList from "./assets/Components/Class/Slist";
import ClassForm from "./assets/Components/Class/Sform";

import FeesStructure from "./assets/Components/Fees/Structure";
import FeesSubmission from "./assets/Components/Fees/Submission";
import FeesVoucher from "./assets/Components/Fees/Voucher";

import Admission from "./assets/Components/Addmission/Sadmission";
import ExamSchedule from "./assets/Components/Exam/Schedule";
import ExamResult from "./assets/Components/Exam/Result";

import Spinner from "./assets/Components/Spinner";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading)
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Spinner />
      </div>
    );

  if (!user) return <Navigate to="/login" replace />;

  return children;
}

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<FlowbiteDashboard />} />
          <Route path="/classes" element={<ClassList />} />
          <Route path="/classes/add" element={<ClassForm />} />
          <Route path="/classes/edit/:id" element={<ClassForm />} />
          <Route path="/subjects" element={<SubjectList />} />
          <Route path="/subjects/edit/:id" element={<SubjectEdit />} />
          <Route path="/syllabus" element={<SyllabusList />} />
          <Route path="/syllabus/add" element={<SyllabusAdd />} />
          <Route path="/syllabus/edit/:id" element={<SyllabusAdd />} />
          <Route path="/students" element={<StudentsList />} />
          <Route path="/students/edit" element={<StudentEdit />} />
          <Route path="/students/edit/:id" element={<StudentEdit />} />
          <Route path="/students/transfer" element={<StudentTransfer />} />
          <Route path="/teachers" element={<TeacherList />} />
          <Route path="/teacher/add" element={<TeacherAdd />} />
          <Route path="/teachers/edit/:id" element={<TeacherAdd />} />
          <Route path="/teachers/allocate" element={<TeacherAllocate />} />
          <Route path="/school" element={<SchoolRegistration />} />
          <Route path="/fees/structure" element={<FeesStructure />} />
          <Route path="/fees/submission" element={<FeesSubmission />} />
          <Route path="/fees/voucher" element={<FeesVoucher />} />
          <Route path="/admissions" element={<Admission />} />
          <Route path="/exam/schedule" element={<ExamSchedule />} />
          <Route path="/exam/results" element={<ExamResult />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>

        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
