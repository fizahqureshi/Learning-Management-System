import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button, TextField, Card, CardContent } from "@mui/material";
import { FaChalkboardTeacher, FaPlusCircle } from "react-icons/fa";

const TeacherLiveSession = ({ sessions, setSessions }) => {
  const [internalSessions, setInternalSessions] = useState([]);
  const realSessions = sessions || internalSessions;
  const updateSessions = setSessions || setInternalSessions;

  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    link: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const newSession = {
      id: Date.now(),
      ...formData,
    };
    updateSessions([...realSessions, newSession]);
    setFormData({ title: "", date: "", time: "", link: "" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        padding: "20px",
        maxWidth: "900px",
        margin: "auto",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "28px", fontWeight: "700", display: "flex", alignItems: "center", gap: "10px" }}>
        <FaChalkboardTeacher /> Teacher Live Sessions
      </h1>
      <p style={{ marginTop: "6px", color: "#555", fontSize: "14px" }}>
        Create, schedule and manage student live classes in real time.
      </p>
      <Card style={{ marginTop: "20px" }}>
        <CardContent>
          <h3 style={{ fontWeight: "600", marginBottom: "15px" }}>
            Add New Live Session
          </h3>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <TextField fullWidth label="Session Title" name="title" value={formData.title} onChange={handleChange} />
            <TextField fullWidth label="Date" type="date" name="date" value={formData.date} onChange={handleChange} InputLabelProps={{ shrink: true }} />
            <TextField fullWidth label="Time" type="time" name="time" value={formData.time} onChange={handleChange} InputLabelProps={{ shrink: true }} />
            <TextField fullWidth label="Meeting Link" name="link" value={formData.link} onChange={handleChange} />
          </div>

          <Button
            variant="contained"
            startIcon={<FaPlusCircle />}
            onClick={handleSubmit}
            style={{ marginTop: "15px", background: "#3b82f6", textTransform: "none" }}
          >
            Add Session
          </Button>
        </CardContent>
      </Card>
      <div style={{ marginTop: "30px" }}>
        <h3 style={{ fontWeight: "600", marginBottom: "10px" }}>Scheduled Sessions</h3>

        {realSessions.length === 0 ? (
          <p style={{ color: "#777" }}>No sessions created yet.</p>
        ) : (
          realSessions.map((s) => (
            <motion.div
              key={s.id}
              whileHover={{ scale: 1.02 }}
              style={{
                background: "#fff",
                padding: "15px",
                marginBottom: "12px",
                borderRadius: "8px",
                boxShadow: "0px 3px 8px rgba(0,0,0,0.1)",
              }}
            >
              <strong>{s.title}</strong>  
              <p style={{ margin: 0, color: "#666" }}>
                {s.date} • {s.time}
              </p>
              <a href={s.link} style={{ color: "#3b82f6", fontSize: "14px" }} target="_blank" rel="noreferrer">
                Join Link
              </a>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
};

export default TeacherLiveSession;
