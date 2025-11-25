import React from "react";
import { motion } from "framer-motion";
import { LinearProgress } from "@mui/material";
import { FaStar, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

const Grade = () => {
  const courses = [
    { name: "JavaScript", grade: 85 },
    { name: "Python", grade: 92 },
    { name: "Web Development", grade: 78 },
    { name: "Designing", grade: 88 },
    { name: "Marketing", grade: 95 },
    { name: "Teaching", grade: 80 },
  ];
const getStatus = (grade) => {
    if (grade >= 90) return { text: "Excellent", color: "#4e73df", icon: <FaStar /> };
    if (grade >= 75) return { text: "Good", color: "#1cc88a", icon: <FaCheckCircle /> };
    return { text: "Needs Improvement", color: "#e74a3b", icon: <FaExclamationCircle /> };
  };

  const average = Math.round(courses.reduce((acc, c) => acc + c.grade, 0) / courses.length);

  return (
    <div style={styles.container}>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={styles.header}
      >
        <h1 style={styles.title}>My Grades</h1>
        <p style={styles.subtitle}>Track your course performance and overall progress</p>
      </motion.header>

      <motion.div style={styles.grid}>
        {courses.map((course, idx) => {
          const status = getStatus(course.grade);
          return (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03 }}
              style={{ ...styles.card, borderLeft: `6px solid ${status.color}` }}
            >
              <div style={styles.courseHeader}>
                <span style={styles.courseName}>{course.name}</span>
                <span style={{ color: status.color, fontSize: 20 }}>{status.icon}</span>
              </div>
              <LinearProgress
                variant="determinate"
                value={course.grade}
                style={{ height: 10, borderRadius: 5, marginTop: 10 }}
              />
              <p style={{ ...styles.gradeText, color: status.color }}>
                {course.grade}% - {status.text}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        style={styles.overall}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
   <h2>Overall Average: {average}%</h2>
        <LinearProgress variant="determinate" value={average} style={{ height: 12, borderRadius: 6 }} />
      </motion.div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    fontFamily: "'Roboto', sans-serif",
    background: "linear-gradient(135deg, #f4f5f7, #e8f0fe)",
    minHeight: "100vh",
  },
  header: {
    textAlign: "center",
    marginBottom: "30px",
  },
  title: {
    fontSize: "36px",
    fontWeight: 700,
    color: "#333",
  },
  subtitle: {
    fontSize: "16px",
    color: "#555",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#fff",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 12px 25px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
  },
  courseHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "18px",
    fontWeight: 600,
  },
  courseName: {
    color: "#333",
  },
  gradeText: {
    marginTop: 10,
    fontWeight: 600,
  },
  overall: {
    marginTop: "40px",
    textAlign: "center",
  },
};
export default Grade;
