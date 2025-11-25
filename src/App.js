import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// components
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import ChatButton from "./components/ChatButton";
import Footer from "./components/Footer/Footer";

// Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Logout from "./pages/Logout";
import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import Admission from "./pages/Admission";
import ChatPage from "./pages/ChatPage";
import MyCourses from "./pages/MyCourses";
import Students from "./pages/Students";
import StudentDashboard from "./pages/StudentDashboard";
import Fees from "./pages/Fees";
import ExamSchedule from "./pages/ExamSchedule";
import Grades from "./pages/Grades";
import Notes from "./pages/Notes";
import LiveSession from "./pages/LiveSession";
import TeacherList from "./pages/TeacherList";
import Syllabus from "./pages/Syllabus";
import Salary from "./pages/Salary";
import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherNotes from "./pages/TeacherNotes";
import TeacherGrades from "./pages/TeacherGrades";
import TeacherLiveSession from "./pages/TeacherLiveSession";
import Admin from "./pages/Admin";
import Settings from "./pages/Settings";

import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";

import "./App.css";

const App = () => {
  const [sidebarPinned, setSidebarPinned] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const mainClasses = sidebarPinned
    ? "main-content sidebar-open"
    : "main-content";

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return <p>Loading...</p>;

  const ProtectedRoute = ({ children }) => {
    if (!user) return <Navigate to="/signup" replace />;
    return children;
  };

  return (
    <BrowserRouter>
      {user && <Navbar />}
      {user && (
        <Sidebar pinned={sidebarPinned} setPinned={setSidebarPinned} />
      )}

      <div className={user ? mainClasses : ""}>
        <div className="content-card">
          <Routes>
            {/* Auth Routes */}
            <Route
              path="/login"
              element={!user ? <Login /> : <Navigate to="/" replace />}
            />
            <Route
              path="/signup"
              element={!user ? <Signup /> : <Navigate to="/" replace />}
            />
            <Route path="/logout" element={<Logout />} />

            {/* Protected Pages */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tasks"
              element={
                <ProtectedRoute>
                  <Tasks />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admission"
              element={
                <ProtectedRoute>
                  <Admission />
                </ProtectedRoute>
              }
            />
            <Route
              path="/chat"
              element={
                <ProtectedRoute>
                  <ChatPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-courses"
              element={
                <ProtectedRoute>
                  <MyCourses />
                </ProtectedRoute>
              }
            />
            <Route
              path="/students"
              element={
                <ProtectedRoute>
                  <Students />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student-dashboard"
              element={
                <ProtectedRoute>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/fees"
              element={
                <ProtectedRoute>
                  <Fees />
                </ProtectedRoute>
              }
            />
            <Route
              path="/exam-schedule"
              element={
                <ProtectedRoute>
                  <ExamSchedule />
                </ProtectedRoute>
              }
            />
            <Route
              path="/grades"
              element={
                <ProtectedRoute>
                  <Grades />
                </ProtectedRoute>
              }
            />
            <Route
              path="/notes"
              element={
                <ProtectedRoute>
                  <Notes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/live-session"
              element={
                <ProtectedRoute>
                  <LiveSession />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher-list"
              element={
                <ProtectedRoute>
                  <TeacherList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/syllabus"
              element={
                <ProtectedRoute>
                  <Syllabus />
                </ProtectedRoute>
              }
            />
            <Route
              path="/salary"
              element={
                <ProtectedRoute>
                  <Salary />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher-dashboard"
              element={
                <ProtectedRoute>
                  <TeacherDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher-notes"
              element={
                <ProtectedRoute>
                  <TeacherNotes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher-grades"
              element={
                <ProtectedRoute>
                  <TeacherGrades />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher-live-session"
              element={
                <ProtectedRoute>
                  <TeacherLiveSession />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />

            {/* 404 */}
            <Route
              path="*"
              element={<Navigate to={user ? "/" : "/signup"} replace />}
            />
          </Routes>
        </div>

        {user && <Footer />}
      </div>

      {/* Global Chat Icon */}
      {user && <ChatButton />}
    </BrowserRouter>
  );
};

export default App;
