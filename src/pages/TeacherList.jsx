import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { ref, onValue } from "firebase/database";
import { motion } from "framer-motion";

const fakeTeachers = [
  { name: "Ali", subject: "Python Development" },
  { name: "Salar", subject: "React Development" },
];

const TeacherList = () => {
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    const teacherRef = ref(db, "teachers");
    onValue(teacherRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const formatted = Object.values(data);
        setTeachers([...fakeTeachers, ...formatted]);
      } else {
        setTeachers(fakeTeachers);
      }
    });
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "Poppins" }}>
      <h1 style={{ marginBottom: "1.5rem" }}>Teacher List</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "1.5rem",
        }}
      >
        {teachers.map((t, i) => (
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
            <h3 style={{ marginBottom: 8 }}>{t.name}</h3>
            <p style={{ color: "#555" }}>{t.subject}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TeacherList;

