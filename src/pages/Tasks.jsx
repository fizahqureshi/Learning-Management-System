import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button, Tabs, Tab, LinearProgress, IconButton } from "@mui/material";
import { FaBook, FaCalendarAlt, FaCheckCircle, FaTimesCircle, FaExclamationCircle } from "react-icons/fa";
import { Calendar } from "react-calendar";
import "react-calendar/dist/Calendar.css"; 
const assignmentData = [
  {
    id: 1,
    title: "React Project Setup",
    subject: "React",
    instructor: "Ali",
    due: "2025-11-25",
    status: "Pending",
    progress: 20,
    description: "Create a basic React project with components and routing.",
  },
  {
    id: 2,
    title: "Python Data Analysis",
    subject: "Python",
    instructor: "Hamza",
    due: "2025-11-22",
    status: "Submitted",
    progress: 100,
    description: "Analyze dataset using Pandas and Matplotlib.",
  },
  {
    id: 3,
    title: "Web Design Mockup",
    subject: "Design",
    instructor: "Sara",
    due: "2025-11-28",
    status: "Overdue",
    progress: 50,
    description: "Create a landing page mockup in Figma or Adobe XD.",
  },
  {
    id: 4,
    title: "Marketing Strategy Plan",
    subject: "Marketing",
    instructor: "Omar",
    due: "2025-11-30",
    status: "Pending",
    progress: 0,
    description: "Prepare a marketing plan for a new product launch.",
  },
  {
    id: 5,
    title: "Web Development Final Project",
    subject: "Web Development",
    instructor: "Ali",
    due: "2025-12-05",
    status: "Upcoming",
    progress: 0,
    description: "Build a full-stack web application using React & Node.",
  },
];

const filters = ["All", "Pending", "Submitted", "Overdue", "Upcoming"];

const Tasks = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [calendarDate, setCalendarDate] = useState(new Date());

  const filteredAssignments = assignmentData.filter((a) =>
    selectedFilter === "All" ? true : a.status === selectedFilter
  );

  return (
    <div style={{ padding: "2rem", fontFamily: "Poppins, sans-serif", background: "#f7f9fc", minHeight: "100vh" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>Tasks & Assignments</h1>
        <p style={{ color: "#555", fontSize: "1.1rem" }}>View your tasks, deadlines, and submissions</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} style={{ marginTop: "2rem", marginBottom: "2rem" }}>
        <Tabs
          value={selectedFilter}
          onChange={(e, val) => setSelectedFilter(val)}
          textColor="primary"
          indicatorColor="primary"
          variant="scrollable"
          scrollButtons="auto"
        >
          {filters.map((f, i) => (
            <Tab key={i} label={f} value={f} style={{ textTransform: "none", fontWeight: 600 }} />
          ))}
        </Tabs>
      </motion.div>

      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: "300px" }}>
          {filteredAssignments.map((a, i) => (
            <motion.div
              key={a.id}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(0,0,0,0.12)" }}
              style={{ background: "#fff", borderRadius: "15px", padding: "1.5rem", marginBottom: "1.5rem", position: "relative" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                <h3 style={{ margin: 0, fontWeight: 700 }}>{a.title}</h3>
                <span style={{
                  padding: "0.3rem 0.8rem",
                  borderRadius: "20px",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "#fff",
                  background: a.status === "Pending" ? "#FF9800" : a.status === "Submitted" ? "#4CAF50" : "#F44336"
                }}>
                  {a.status}
                </span>
              </div>
              <p style={{ margin: "0.2rem 0", color: "#555", fontSize: "0.95rem" }}>
                <FaBook style={{ marginRight: "0.5rem" }}/> {a.subject} | Instructor: {a.instructor}
              </p>
              <p style={{ margin: "0.2rem 0", color: "#555", fontSize: "0.95rem" }}>
                <FaCalendarAlt style={{ marginRight: "0.5rem" }}/> Due: {a.due}
              </p>
              <p style={{ margin: "0.5rem 0", color: "#777", fontSize: "0.9rem" }}>{a.description}</p>
              <LinearProgress variant="determinate" value={a.progress} style={{ height: "8px", borderRadius: "5px", marginTop: "0.5rem", marginBottom: "1rem" }} />
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <Button variant="outlined" style={{ textTransform: "none", fontWeight: 600 }} size="small">View Assignment</Button>
                {a.status === "Pending" ? (
                  <Button variant="contained" style={{ textTransform: "none", fontWeight: 600, background: "#6C63FF" }} size="small">Submit Work</Button>
                ) : (
                  <Button variant="contained" style={{ textTransform: "none", fontWeight: 600, background: "#4CAF50" }} size="small">View Submission</Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        <div style={{ width: "300px", minWidth: "250px", background: "#fff", borderRadius: "15px", padding: "1rem", height: "fit-content" }}>
          <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>Upcoming Dates</h3>
          <Calendar
            onChange={setCalendarDate}
            value={calendarDate}
            tileClassName={({ date, view }) => {
              const dayAssignments = assignmentData.filter(a => new Date(a.due).toDateString() === date.toDateString());
              if(dayAssignments.length > 0) return "assignment-day";
            }}
          />
          <div style={{ marginTop: "1rem", fontSize: "0.9rem", color: "#555" }}>
            <p><FaExclamationCircle style={{ color: "#F44336", marginRight:"0.3rem"}}/> Overdue</p>
            <p><FaCheckCircle style={{ color: "#4CAF50", marginRight:"0.3rem"}}/> Submitted</p>
            <p><FaTimesCircle style={{ color: "#FF9800", marginRight:"0.3rem"}}/> Pending</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;
