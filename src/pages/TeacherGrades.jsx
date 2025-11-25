import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TextField, Button } from "@mui/material";
import { FaEdit, FaSave, FaTimes } from "react-icons/fa";

const TeacherGrade = () => {
  const initialStudents = [
    { name: "Alice", JavaScript: 85, Python: 92, WebDev: 78 },
    { name: "Bob", JavaScript: 75, Python: 88, WebDev: 80 },
    { name: "Charlie", JavaScript: 95, Python: 98, WebDev: 90 },
  ];

  const [students, setStudents] = useState(initialStudents);
  const [editing, setEditing] = useState({ open: false, studentIndex: null, course: "", value: "" });

  const handleEdit = (index, course) => {
    setEditing({ open: true, studentIndex: index, course, value: students[index][course] });
  };

  const handleSave = () => {
    const updated = [...students];
    updated[editing.studentIndex][editing.course] = parseInt(editing.value);
    setStudents(updated);
    setEditing({ open: false, studentIndex: null, course: "", value: "" });
  };

  return (
    <div style={styles.container}>
      <motion.header initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h1 style={styles.title}>Student Grades</h1>
        <p style={styles.subtitle}>View and update student grades for courses</p>
      </motion.header>

      <TableContainer component={Paper} style={{ marginTop: 20 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Student</TableCell>
              <TableCell>JavaScript</TableCell>
              <TableCell>Python</TableCell>
              <TableCell>Web Development</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.map((student, idx) => (
              <TableRow key={idx}>
                <TableCell>{student.name}</TableCell>
                {["JavaScript", "Python", "WebDev"].map((course) => (
                  <TableCell key={course}>
                    {student[course] ?? 0}{" "}
                    <FaEdit style={{ cursor: "pointer", marginLeft: 8 }} onClick={() => handleEdit(idx, course)} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <AnimatePresence>
        {editing.open && (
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
              <h2>Edit Grade</h2>
              <TextField
                type="number"
                value={editing.value}
                onChange={(e) => setEditing({ ...editing, value: e.target.value })}
                fullWidth
                style={{ marginBottom: 20 }}
              />
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<FaSave />}
                  onClick={handleSave}
                >
                  Save
                </Button>
                <Button
                  variant="outlined"
                  color="secondary"
                  startIcon={<FaTimes />}
                  onClick={() => setEditing({ open: false, studentIndex: null, course: "", value: "" })}
                >
                  Cancel
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const styles = {
  container: {
    padding: 30,
    fontFamily: "'Roboto', sans-serif",
    background: "linear-gradient(135deg, #f4f5f7, #e8f0fe)",
    minHeight: "100vh",
  },
  title: {
    fontSize: 36,
    fontWeight: 700,
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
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
    padding: 25,
    borderRadius: 15,
    width: "90%",
    maxWidth: 400,
    boxShadow: "0 12px 25px rgba(0,0,0,0.2)",
  },
};

export default TeacherGrade;
