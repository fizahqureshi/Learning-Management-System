import React from "react";
import { motion } from "framer-motion";
import { FaBook, FaClock, FaCalendarAlt, FaCode, FaPalette, FaBullhorn } from "react-icons/fa";
const ExamSchedule = () => {
const exams = [
    {
      subject: "JavaScript",
      type: "Hackathon",
      date: "2025-12-05",
      time: "10:00 AM",
      status: "Upcoming",
      icon: <FaCode style={{ marginRight: 5, color: "#4e73df" }} />,
    },
    {
      subject: "Python",
      type: "Project Submission",
      date: "2025-12-07",
      time: "12:00 PM",
      status: "Upcoming",
      icon: <FaCode style={{ marginRight: 5, color: "#4e73df" }} />,
    },
    {
      subject: "Web Development",
      type: "Quiz",
      date: "2025-12-09",
      time: "09:00 AM",
      status: "Upcoming",
      icon: <FaCode style={{ marginRight: 5, color: "#1cc88a" }} />,
    },
    {
      subject: "Designing",
      type: "Final Exam",
      date: "2025-12-12",
      time: "02:00 PM",
      status: "Upcoming",
      icon: <FaPalette style={{ marginRight: 5, color: "#f6c23e" }} />,
    },
    {
      subject: "Marketing",
      type: "Assignment",
      date: "2025-12-14",
      time: "11:00 AM",
      status: "Upcoming",
      icon: <FaBullhorn style={{ marginRight: 5, color: "#36b9cc" }} />,
    },
    {
      subject: "Teaching Methodology",
      type: "Quiz",
      date: "2025-12-16",
      time: "01:00 PM",
      status: "Upcoming",
      icon: <FaBook style={{ marginRight: 5, color: "#858796" }} />,
    },
  ];
const getStatusColor = (status) => {
    switch (status) {
      case "Upcoming":
        return "#1cc88a";
      case "Completed":
        return "#4e73df";
      case "Missed":
        return "#e74a3b";
      default:
        return "#6c757d";
    }
  };

const calculateDaysLeft = (date) => {
    const examDate = new Date(date);
    const today = new Date();
    const diffTime = examDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 ? diffDays : 0;
  };

  return (
    <div style={styles.container}>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={styles.header}
      >
        <h1 style={styles.title}>
          <FaCalendarAlt style={{ marginRight: 10 }} /> Exam & Hackathon Schedule
        </h1>
        <p style={styles.subtitle}>
          Stay updated with your upcoming exams, hackathons, and project submissions for all courses.
        </p>
      </motion.header>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={styles.cardsGrid}
      >
        {exams.map((exam, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            style={styles.card}
          >
            <div style={styles.cardHeader}>
              <div style={styles.subjectIcon}>{exam.icon}</div>
              <h2 style={styles.subject}>{exam.subject}</h2>
            </div>
            <p style={styles.type}>{exam.type}</p>
            <p style={styles.date}>
              <FaCalendarAlt style={{ marginRight: 5, color: "#4e73df" }} />
              {exam.date}
            </p>
            <p style={styles.time}>
              <FaClock style={{ marginRight: 5, color: "#f6c23e" }} />
              {exam.time}
            </p>
            <span style={{ ...styles.status, backgroundColor: getStatusColor(exam.status) }}>
              {exam.status}
            </span>
            <p style={styles.daysLeft}>{calculateDaysLeft(exam.date)} days left</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        style={styles.footerText}
      >
        Keep practicing, preparing for hackathons, and submit your projects on time!
      </motion.p>
    </div>
  );
};
const styles = {
  container: {
    padding: "30px",
    fontFamily: "'Roboto', sans-serif",
    background: "linear-gradient(135deg, #f4f5f7, #e8eaf6)",
    minHeight: "100vh",
  },
  header: {
    marginBottom: "30px",
    textAlign: "center",
  },
  title: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#333",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  subtitle: {
    fontSize: "16px",
    color: "#555",
    marginTop: "8px",
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
    marginBottom: "40px",
  },
  card: {
    background: "#fff",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    position: "relative",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    marginBottom: "10px",
  },
  subjectIcon: {
    fontSize: "24px",
    marginRight: "10px",
  },
  subject: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#333",
  },
  type: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "10px",
  },
  date: {
    fontSize: "14px",
    color: "#4e73df",
    marginBottom: "5px",
    display: "flex",
    alignItems: "center",
  },
  time: {
    fontSize: "14px",
    color: "#f6c23e",
    marginBottom: "10px",
    display: "flex",
    alignItems: "center",
  },
  status: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#fff",
    padding: "4px 10px",
    borderRadius: "12px",
    marginBottom: "10px",
  },
  daysLeft: {
    fontSize: "14px",
    color: "#555",
  },
  footerText: {
    textAlign: "center",
    color: "#555",
    fontSize: "16px",
  },
};

export default ExamSchedule;
