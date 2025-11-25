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
import {
  FaUserGraduate,
  FaClipboardList,
  FaChalkboardTeacher,
  FaStar,
} from "react-icons/fa";

const TeacherDashboard = () => {
  const attendanceData = [
    { name: "Present", value: 75 },
    { name: "Absent", value: 25 },
  ];

  const assignmentData = [
    { name: "Completed", value: 50 },
    { name: "Pending", value: 50 },
  ];

  const attendanceByClass = [
    { class: "Class A", attendance: 80 },
    { class: "Class B", attendance: 70 },
    { class: "Class C", attendance: 90 },
  ];

  const COLORS = ["#4e73df", "#f6c23e"];

  const recentActivities = [
    "Student Soha submitted Assignment 3",
    "Student Ahmed Raza scored 85 in Quiz 2",
    "Prepare materials for Class B",
    "Review Assignment 4 submissions",
  ];

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Teacher Dashboard</h1>
        <p style={styles.subtitle}>Manage students, classes, and assignments efficiently</p>
      </header>

      <section style={styles.cardsGrid}>
        <InfoCard icon={<FaUserGraduate size={28} />} title="Total Students" value="120" color="#4e73df" />
        <InfoCard icon={<FaClipboardList size={28} />} title="Pending Assignments" value="24" color="#1cc88a" />
        <InfoCard icon={<FaChalkboardTeacher size={28} />} title="Upcoming Classes" value="5" color="#36b9cc" />
        <InfoCard icon={<FaStar size={28} />} title="Average Score" value="78%" color="#f6c23e" />
      </section>

      <section style={styles.chartsGrid}>
        <Card title="Attendance Overview">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={attendanceByClass} margin={{ top: 20 }}>
              <XAxis dataKey="class" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="attendance" fill="#4e73df" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Assignments Completion">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={assignmentData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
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
      </section>

      <section style={styles.recentActivitiesSection}>
        <h2 style={styles.sectionTitle}>Recent Activities</h2>
        <ul style={styles.activityList}>
          {recentActivities.map((activity, idx) => (
            <li key={idx} style={styles.activityItem}>
              {activity}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
const InfoCard = ({ icon, title, value, color }) => (
  <div style={{ ...styles.infoCard, borderLeft: `6px solid ${color}` }}>
    <div style={styles.infoCardHeader}>
      {icon}
      <span style={styles.infoCardTitle}>{title}</span>
    </div>
    <div style={styles.infoCardValue}>{value}</div>
  </div>
);
const Card = ({ title, children }) => (
  <div style={styles.card}>
    <h3 style={styles.cardTitle}>{title}</h3>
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
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginBottom: "40px",
  },
  infoCard: {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
  },
  infoCardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "10px",
    color: "#333",
  },
  infoCardTitle: {
    fontSize: "16px",
    fontWeight: "600",
  },
  infoCardValue: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#333",
  },
  chartsGrid: {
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
  cardTitle: {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "15px",
    color: "#333",
  },
  cardContent: {
    width: "100%",
  },
  recentActivitiesSection: {
    background: "#fff",
    borderRadius: "12px",
    padding: "25px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  },
  sectionTitle: {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "20px",
    color: "#333",
  },
  activityList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  activityItem: {
    padding: "10px 0",
    borderBottom: "1px solid #e0e0e0",
    color: "#555",
  },
};
if (typeof window !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("div[style*='card'], div[style*='infoCard']").forEach((card) => {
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

export default TeacherDashboard;
