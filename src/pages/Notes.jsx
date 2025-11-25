import React, { useState, useEffect } from "react";
import { FaBook } from "react-icons/fa";
import { motion } from "framer-motion";

const Notes = () => {
  const [subject, setSubject] = useState("");
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("studentNotes")) || [];
    setNotes(saved);
  }, []);

  const filteredNotes = subject
    ? notes.filter(n => n.subject === subject)
    : notes;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      style={{ padding: "20px", maxWidth: "850px", margin: "auto" }}
    >
      <h2 style={{ fontSize: "2rem", marginBottom: "10px" }}>
        <FaBook style={{ marginRight: "10px" }} /> Class Notes
      </h2>
      <p style={{ marginBottom: "20px", color: "gray" }}>
        Download lecture notes, study materials, and PDFs uploaded by your teachers.
      </p>

      <select
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        style={{ padding: "8px" }}
      >
        <option value="">All Subjects</option>
        <option>JavaScript</option>
        <option>Python</option>
        <option>Web Development</option>
        <option>Programming</option>
        <option>Designing</option>
        <option>Marketing</option>
        <option>Teaching</option>
      </select>

      <div style={{ marginTop: "20px" }}>
        {filteredNotes.length === 0 && <p>No notes available.</p>}

        {filteredNotes.map((n) => (
          <motion.div
            key={n.id}
            whileHover={{ scale: 1.02 }}
            style={{
              background: "#fafafa",
              padding: "12px",
              borderBottom: "1px solid #ddd",
              borderRadius: "6px",
              marginTop: "10px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>{n.subject} - {n.filename}</span>
            <a 
              href={n.url} 
              download 
              style={{ color: "blue", fontWeight: "bold" }}
            >
              Download
            </a>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Notes;
