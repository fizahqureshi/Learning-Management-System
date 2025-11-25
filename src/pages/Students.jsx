import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { ref, onValue } from "firebase/database";
import { motion } from "framer-motion";

const fakeStudents = [
  { name: "Farhan", father: "Saeed", course: "Python Development" },
  { name: "Rehan", father: "Imran", course: "React Development" },
];

const StudentList = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const studentRef = ref(db, "students");
    onValue(studentRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const formatted = Object.values(data);
        setStudents([...fakeStudents, ...formatted]);
      } else {
        setStudents(fakeStudents);
      }
    });
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "Poppins" }}>
      <h1 style={{ marginBottom: "1.5rem" }}>Student List</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "1.5rem",
        }}
      >
        {students.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            style={{
              padding: "1.5rem",
              background: "#fff",
              borderRadius: "10px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ marginBottom: 8 }}>{s.name}</h3>
            <p>Father: {s.father}</p>
            <p style={{ color: "#555" }}>{s.course}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default StudentList;
