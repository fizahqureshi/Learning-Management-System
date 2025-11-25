import React, { useState } from "react";
import { db } from "../firebase";
import { ref, push } from "firebase/database";
import { motion } from "framer-motion";
import { Button, TextField, MenuItem } from "@mui/material";
import { toast } from "react-toastify";
const courses = [
  "Python Development",
  "Web Development",
  "React Development",
  "UI/UX Designing",
  "Digital Marketing",
  "Science Teaching",
  "Mathematics Teaching",
];

const Admission = () => {
  const [studentData, setStudentData] = useState({
    name: "",
    father: "",
    course: "",
  });

  const [teacherData, setTeacherData] = useState({
    name: "",
    subject: "",
  });

  const handleStudentSubmit = () => {
    if (!studentData.name || !studentData.father || !studentData.course) {
      return toast.error("All student fields required!");
    }

    push(ref(db, "students"), studentData);
    toast.success("Student enrolled successfully!");

    setStudentData({ name: "", father: "", course: "" });
  };

  const handleTeacherSubmit = () => {
    if (!teacherData.name || !teacherData.subject) {
      return toast.error("All teacher fields required!");
    }

    push(ref(db, "teachers"), teacherData);
    toast.success("Teacher enrolled successfully!");

    setTeacherData({ name: "", subject: "" });
  };

  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ fontWeight: 700, marginBottom: "1rem", textAlign: "center" }}
      >
        Enroll Now Join Learn Mate
      </motion.h1>

      <p style={{ textAlign: "center", marginBottom: "2rem", color: "#555" }}>
        Begin your journey as a student or instructor with Learn Mate.
      </p>
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.03 }}
          style={{
            flex: 1,
            minWidth: 350,
            background: "#fff",
            padding: "2rem",
            borderRadius: "12px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ marginBottom: 20 }}>Student Enrollment</h2>

          <TextField
            label="Student Name"
            fullWidth
            size="small"
            style={{ marginBottom: 15 }}
            value={studentData.name}
            onChange={(e) =>
              setStudentData({ ...studentData, name: e.target.value })
            }
          />

          <TextField
            label="Father/Guardian Name"
            fullWidth
            size="small"
            style={{ marginBottom: 15 }}
            value={studentData.father}
            onChange={(e) =>
              setStudentData({ ...studentData, father: e.target.value })
            }
          />

          <TextField
            select
            label="Select Course"
            fullWidth
            size="small"
            style={{ marginBottom: 15 }}
            value={studentData.course}
            onChange={(e) =>
              setStudentData({ ...studentData, course: e.target.value })
            }
          >
            {courses.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </TextField>

          <Button
            variant="contained"
            fullWidth
            onClick={handleStudentSubmit}
            style={{ background: "#6C63FF" }}
          >
            Enroll Student
          </Button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.03 }}
          style={{
            flex: 1,
            minWidth: 350,
            background: "#fff",
            padding: "2rem",
            borderRadius: "12px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ marginBottom: 20 }}>Teacher Enrollment</h2>

          <TextField
            label="Teacher Name"
            fullWidth
            size="small"
            style={{ marginBottom: 15 }}
            value={teacherData.name}
            onChange={(e) =>
              setTeacherData({ ...teacherData, name: e.target.value })
            }
          />

          <TextField
            select
            label="Teaching Subject"
            fullWidth
            size="small"
            style={{ marginBottom: 15 }}
            value={teacherData.subject}
            onChange={(e) =>
              setTeacherData({ ...teacherData, subject: e.target.value })
            }
          >
            {courses.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </TextField>

          <Button
            variant="contained"
            fullWidth
            onClick={handleTeacherSubmit}
            style={{ background: "#FF7043" }}
          >
            Enroll Teacher
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Admission;

