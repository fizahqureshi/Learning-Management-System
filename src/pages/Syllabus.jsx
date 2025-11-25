import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCode,
  FaPython,
  FaLaptopCode,
  FaPalette,
  FaBullhorn,
  FaChalkboardTeacher,
  FaAngleDown,
  FaAngleUp,
  FaPlus,
  FaEdit,
  FaTimes,
} from "react-icons/fa";

const Syllabus = () => {
  const initialCourses = [
    {
      name: "JavaScript",
      icon: <FaCode style={{ marginRight: 8, color: "#4e73df" }} />,
      color: "#4e73df",
      weeks: [
        "JS Basics: Variables, Data Types, Operators",
        "Control Flow & Loops",
        "Functions & Scope",
        "DOM Manipulation",
        "Event Handling & Forms",
        "ES6 Features & Modules",
      ],
    },
    {
      name: "Python",
      icon: <FaPython style={{ marginRight: 8, color: "#1cc88a" }} />,
      color: "#1cc88a",
      weeks: [
        "Python Basics: Variables, Data Types",
        "Conditional Statements & Loops",
        "Functions & Modules",
        "File Handling",
        "OOP Concepts",
        "Libraries: NumPy, Pandas",
      ],
    },
    {
      name: "Web Development",
      icon: <FaLaptopCode style={{ marginRight: 8, color: "#36b9cc" }} />,
      color: "#36b9cc",
      weeks: [
        "HTML Basics & Semantic Tags",
        "CSS: Flexbox, Grid, Animations",
        "JavaScript for Web",
        "Responsive Design & Media Queries",
        "APIs & Fetch",
        "Project: Build Portfolio Website",
      ],
    },
    {
      name: "Designing",
      icon: <FaPalette style={{ marginRight: 8, color: "#f6c23e" }} />,
      color: "#f6c23e",
      weeks: [
        "Design Principles",
        "UI/UX Basics",
        "Wireframing & Mockups",
        "Colors & Typography",
        "Prototyping Tools",
        "Design Project: App Interface",
      ],
    },
    {
      name: "Marketing",
      icon: <FaBullhorn style={{ marginRight: 8, color: "#858796" }} />,
      color: "#858796",
      weeks: [
        "Marketing Fundamentals",
        "Digital Marketing Overview",
        "SEO & SEM",
        "Social Media Strategies",
        "Content Creation",
        "Campaign Analytics",
      ],
    },
    {
      name: "Teaching Methodology",
      icon: <FaChalkboardTeacher style={{ marginRight: 8, color: "#e74a3b" }} />,
      color: "#e74a3b",
      weeks: [
        "Learning Theories",
        "Lesson Planning",
        "Classroom Management",
        "Assessment & Feedback",
        "Interactive Learning",
        "Technology in Teaching",
      ],
    },
  ];

  const [courses, setCourses] = useState(initialCourses);
  const [expanded, setExpanded] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [currentCourse, setCurrentCourse] = useState(null);
  const [newTopic, setNewTopic] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  const toggleExpand = (courseName) => {
    setExpanded((prev) => ({ ...prev, [courseName]: !prev[courseName] }));
  };

  const openAddModal = (course) => {
    setCurrentCourse(course);
    setNewTopic("");
    setEditingIndex(null);
    setModalOpen(true);
  };

  const openEditModal = (course, index, topic) => {
    setCurrentCourse(course);
    setNewTopic(topic);
    setEditingIndex(index);
    setModalOpen(true);
  };

  const saveTopic = () => {
    const updatedCourses = courses.map((c) => {
      if (c.name === currentCourse.name) {
        const updatedWeeks = [...c.weeks];
        if (editingIndex !== null) {
          updatedWeeks[editingIndex] = newTopic;
        } else {
          updatedWeeks.push(newTopic);
        }
        return { ...c, weeks: updatedWeeks };
      }
      return c;
    });
    setCourses(updatedCourses);
    setModalOpen(false);
  };

  return (
    <div style={styles.container}>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={styles.header}
      >
        <h1 style={styles.title}>Syllabus Overview</h1>
        <p style={styles.subtitle}>
          Organize your courses and manage week-by-week topics efficiently.
        </p>
      </motion.header>

      <motion.div style={styles.grid}>
        {courses.map((course, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.03 }}
            style={{ ...styles.card, borderLeft: `6px solid ${course.color}` }}
          >
            <div style={styles.cardHeader} onClick={() => toggleExpand(course.name)}>
              <div style={styles.courseName}>
                {course.icon}
                <span>{course.name}</span>
              </div>
              <div style={styles.expandIcon}>
                {expanded[course.name] ? <FaAngleUp /> : <FaAngleDown />}
              </div>
            </div>

            {expanded[course.name] && (
              <>
                <motion.ul
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  style={styles.weekList}
                >
                  {course.weeks.map((topic, i) => (
                    <li key={i} style={styles.weekItem}>
                      <span style={{ ...styles.weekDot, backgroundColor: course.color }} />
                      <span style={styles.weekLabel}>Week {i + 1}:</span> {topic}
                      <FaEdit
                        style={{ marginLeft: "auto", cursor: "pointer", color: "#888" }}
                        onClick={() => openEditModal(course, i, topic)}
                      />
                    </li>
                  ))}
                </motion.ul>
                <button
                  style={{ ...styles.addButton, backgroundColor: course.color }}
                  onClick={() => openAddModal(course)}
                >
                  <FaPlus style={{ marginRight: 5 }} /> Add Topic
                </button>
              </>
            )}
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            style={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              style={styles.modalContent}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2 style={{ marginBottom: 15 }}>
                {editingIndex !== null ? "Edit Topic" : "Add Topic"} - {currentCourse.name}
              </h2>
              <input
                style={styles.input}
                type="text"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                placeholder="Enter topic title"
              />
              <div style={styles.modalButtons}>
                <button style={{ ...styles.saveButton, backgroundColor: currentCourse.color }} onClick={saveTopic}>
                  Save
                </button>
                <button style={styles.cancelButton} onClick={() => setModalOpen(false)}>
                  <FaTimes style={{ marginRight: 5 }} /> Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// styling
const styles = {
  container: {
    padding: "30px",
    fontFamily: "'Roboto', sans-serif",
    background: "linear-gradient(135deg, #f4f5f7, #e0f2ff)",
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
  },
  subtitle: {
    fontSize: "16px",
    color: "#555",
    marginTop: "8px",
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
    cursor: "pointer",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  courseName: {
    display: "flex",
    alignItems: "center",
    fontSize: "18px",
    fontWeight: "600",
    color: "#333",
  },
  expandIcon: {
    fontSize: "20px",
    color: "#888",
  },
  weekList: {
    marginTop: "15px",
    paddingLeft: "0",
    listStyle: "none",
  },
  weekItem: {
    marginBottom: "10px",
    fontSize: "14px",
    color: "#555",
    display: "flex",
    alignItems: "center",
  },
  weekDot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    marginRight: "10px",
    flexShrink: 0,
  },
  weekLabel: {
    fontWeight: "600",
    marginRight: "5px",
    minWidth: "70px",
    color: "#333",
  },
  addButton: {
    marginTop: "10px",
    padding: "8px 12px",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalContent: {
    background: "#fff",
    padding: "25px",
    borderRadius: "15px",
    width: "90%",
    maxWidth: "400px",
    boxShadow: "0 12px 25px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: "10px 15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "20px",
    fontSize: "14px",
  },
  modalButtons: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
  },
  saveButton: {
    padding: "8px 15px",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  },
  cancelButton: {
    padding: "8px 15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    color: "#333",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },
};

export default Syllabus;
