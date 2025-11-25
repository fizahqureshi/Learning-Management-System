import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { ref, onValue } from "firebase/database";
import { auth } from "../firebase";
import { Button } from "@mui/material";
import { motion } from "framer-motion";
import { FaFileInvoiceDollar, FaPrint } from "react-icons/fa";
const Salary = () => {
const [teacher, setTeacher] = useState(null);
const userName = auth.currentUser?.displayName;
const BASE_SALARY = 20000;
const BONUS = 1500;

useEffect(() => {
const teacherRef = ref(db, "teachers");
onValue(teacherRef, (snapshot) => {
  const data = snapshot.val();
  if (!data) return;

  const list = Object.values(data);
  const found = list.find((t) => t.name === userName);
  setTeacher(found || null);
});


}, [userName]);

const handlePrint = () => {
window.print();
};

return (
<div style={{ padding: "2rem", fontFamily: "Poppins, sans-serif" }}>
<motion.h1
initial={{ opacity: 0, y: 25 }}
animate={{ opacity: 1, y: 0 }}
style={{
textAlign: "center",
marginBottom: "2rem",
fontWeight: 700,
}}
>
Teacher Salary Details
</motion.h1>


  {!teacher ? (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        background: "#fff3e0",
        padding: "1.5rem",
        textAlign: "center",
        borderRadius: 12,
        color: "#b36b00",
        fontWeight: 600,
      }}
    >
      You are not enrolled as a teacher.
    </motion.div>
  ) : (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        background: "#fff",
        padding: "2rem",
        borderRadius: "14px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        maxWidth: 600,
        margin: "auto",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <FaFileInvoiceDollar size={30} />
        <h2>Learn Mate – Salary Slip</h2>
      </div>

      <p><strong>Name:</strong> {teacher.name}</p>
      <p><strong>Subject:</strong> {teacher.subject}</p>

      <hr style={{ margin: "1rem 0" }} />

      <p><strong>Base Salary:</strong> ₹{BASE_SALARY}</p>
      <p><strong>Bonus:</strong> Rs{BONUS}</p>

      <h3 style={{ marginTop: "1rem" }}>
        Total Salary: Rs{BASE_SALARY + BONUS}
      </h3>

      <Button
        variant="contained"
        fullWidth
        onClick={handlePrint}
        style={{
          marginTop: "1.5rem",
          background: "#FF7043",
          fontWeight: 600,
        }}
      >
        <FaPrint style={{ marginRight: 8 }} /> Print Salary Slip
      </Button>
    </motion.div>
  )}
</div>


);
};

export default Salary;
