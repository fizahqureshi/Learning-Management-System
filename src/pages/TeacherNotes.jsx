import React, { useState, useEffect } from "react";
import { FaUpload, FaTrash } from "react-icons/fa";
import { motion } from "framer-motion";

const TeacherNotes = () => {
  const [subject, setSubject] = useState("");
  const [file, setFile] = useState(null);
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("teacherNotes")) || [];
    setNotes(savedNotes);
  }, []);

  const handleUpload = (e) => {
    e.preventDefault();

    if (!subject || !file) {
      alert("Select subject and a file!");
      return;
    }

    const newNote = {
      id: Date.now(),
      subject,
      filename: file.name,
      url: URL.createObjectURL(file),
    };
    const updatedNotes = [...notes, newNote];
    setNotes(updatedNotes);
    localStorage.setItem("teacherNotes", JSON.stringify(updatedNotes));
    const studentCopies = JSON.parse(localStorage.getItem("studentNotes")) || [];
    const updatedStudentCopy = [...studentCopies, newNote];
    localStorage.setItem("studentNotes", JSON.stringify(updatedStudentCopy));

    setSubject("");
    setFile(null);
  };

  const handleDelete = (id) => {
    const updated = notes.filter((n) => n.id !== id);
    setNotes(updated);
    localStorage.setItem("teacherNotes", JSON.stringify(updated));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      style={{ padding: "20px", maxWidth: "850px", margin: "auto" }}
    >
      <h2 style={{ fontSize: "2rem", marginBottom: "10px" }}>Teacher Notes Upload</h2>
      <p style={{ marginBottom: "20px", color: "gray" }}>
        Upload PDFs and notes by subject. Students will receive copies permanently.
      </p>

      <form 
        onSubmit={handleUpload}
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          padding: "15px",
          border: "1px solid #ddd",
          borderRadius: "8px",
        }}
      >
        <select 
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={{ padding: "8px" }}
        >
          <option value="">Select Subject</option>
          <option>JavaScript</option>
          <option>Python</option>
          <option>Web Development</option>
          <option>Programming</option>
          <option>Designing</option>
          <option>Marketing</option>
          <option>Teaching</option>
        </select>

        <input 
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button style={{ padding: "8px 15px", display: "flex", gap: "5px" }}>
          <FaUpload /> Upload
        </button>
      </form>

      <h3 style={{ marginTop: "25px" }}>Uploaded Notes</h3>

      <div>
        {notes.map((n) => (
          <motion.div
            key={n.id}
            whileHover={{ scale: 1.02 }}
            style={{
              background: "#f8f8f8",
              padding: "12px",
              marginTop: "10px",
              borderRadius: "6px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>{n.subject} - {n.filename}</span>
            <button 
              onClick={() => handleDelete(n.id)}
              style={{ color: "red", display: "flex", gap: "5px" }}
            >
              <FaTrash /> Delete
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default TeacherNotes;
