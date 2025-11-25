import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { FaUserGraduate, FaTasks, FaClipboardCheck } from "react-icons/fa";

const StudentDashboard = () => {
  const attendanceData = [
    { name: "Present", value: 80 },
    { name: "Absent", value: 20 },
  ];

  const assignmentData = [
    { name: "Completed", value: 60 },
    { name: "Pending", value: 40 },
  ];

  const COLORS = ["#4e73df", "#f6c23e"];

  const studentsProgress = [
    { task: "Attendance", progress: 80, color: "#4e73df" },
    { task: "Assignments", progress: 60, color: "#1cc88a" },
    { task: "Quizzes", progress: 70, color: "#36b9cc" },
  ];

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Student Dashboard</h1>
        <p style={styles.subtitle}>Track your attendance, assignments, quizzes, and overall progress</p>
      </header>

      <section style={styles.cardsGrid}>
        <Card icon={<FaUserGraduate size={28} />} title="Attendance">
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie
                data={attendanceData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={60}
                dataKey="value"
                paddingAngle={5}
              >
                {attendanceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card icon={<FaTasks size={28} />} title="Assignments">
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie
                data={assignmentData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={60}
                dataKey="value"
                paddingAngle={5}
              >
                {assignmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card icon={<FaClipboardCheck size={28} />} title="Quizzes">
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={studentsProgress} margin={{ top: 10 }}>
              <XAxis dataKey="task" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="progress" fill="#36b9cc" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </section>

      <section style={styles.progressSection}>
        <h2 style={styles.sectionTitle}>Overall Progress</h2>
        {studentsProgress.map((item, idx) => (
          <div key={idx} style={styles.progressContainer}>
            <span style={styles.progressLabel}>{item.task}</span>
            <div style={styles.progressBarBackground}>
              <div
                style={{
                  ...styles.progressBarFill,
                  width: `${item.progress}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
            <span style={styles.progressPercent}>{item.progress}%</span>
          </div>
        ))}
      </section>
    </div>
  );
};

// Reusable Card component
const Card = ({ icon, title, children }) => (
  <div style={styles.card}>
    <div style={styles.cardHeader}>
      {icon}
      <h3 style={styles.cardTitle}>{title}</h3>
    </div>
    <div style={styles.cardContent}>{children}</div>
  </div>
);

const styles = {
  container: {
    padding: "20px",
    fontFamily: "'Roboto', sans-serif",
    background: "#f4f5f7",
    minHeight: "100vh",
  },
  header: {
    marginBottom: "30px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#333",
    marginBottom: "5px",
  },
  subtitle: {
    fontSize: "16px",
    color: "#555",
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
    marginBottom: "40px",
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "15px",
    color: "#4e73df",
  },
  cardTitle: {
    fontSize: "18px",
    fontWeight: "600",
  },
  cardContent: {
    width: "100%",
  },
  progressSection: {
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  },
  sectionTitle: {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "20px",
    color: "#333",
  },
  progressContainer: {
    display: "flex",
    alignItems: "center",
    marginBottom: "12px",
    gap: "10px",
  },
  progressLabel: {
    width: "120px",
    fontWeight: "500",
    color: "#555",
  },
  progressBarBackground: {
    flex: 1,
    height: "14px",
    background: "#e0e0e0",
    borderRadius: "7px",
    overflow: "hidden",
  },
  progressBarFill: {
    height: "14px",
    borderRadius: "7px 0 0 7px",
    transition: "width 1s ease-in-out",
  },
  progressPercent: {
    width: "40px",
    fontWeight: "500",
    color: "#333",
    textAlign: "right",
  },
};
// hover effects
if (typeof window !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("div[style*='card']").forEach((card) => {
      card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-5px)";
        card.style.boxShadow = "0 12px 24px rgba(0,0,0,0.15)";
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
        card.style.boxShadow = "0 6px 18px rgba(0,0,0,0.08)";
      });
    });
  });
}

export default StudentDashboard;
