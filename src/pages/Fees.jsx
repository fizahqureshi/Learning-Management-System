import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { ref, onValue } from "firebase/database";
import { auth } from "../firebase";
import { Button } from "@mui/material";
import { motion } from "framer-motion";
import { FaFileInvoice, FaPrint } from "react-icons/fa";
const Fees = () => {
const [student, setStudent] = useState(null);
const userName = auth.currentUser?.displayName;
const MONTHLY_FEE = 5000;
const LATE_FEE = 500;

useEffect(() => {
const studentRef = ref(db, "students");

onValue(studentRef, (snapshot) => {
  const data = snapshot.val();
  if (!data) return;

  const list = Object.values(data);
  const found = list.find((s) => s.name === userName);
  setStudent(found || null);
});

}, [userName]);

const handlePrint = () => {
window.print();
};

return (
<div style={{ padding: "2rem", fontFamily: "Poppins, sans-serif" }}>
<motion.h1
initial={{ opacity: 0, y: 30 }}
animate={{ opacity: 1, y: 0 }}
style={{
textAlign: "center",
marginBottom: "2rem",
fontWeight: 700,
}}
>
Student Fee Details
</motion.h1>


  {!student ? (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        background: "#fff2f2",
        padding: "1.5rem",
        textAlign: "center",
        borderRadius: 12,
        color: "#b30000",
        fontWeight: 600,
      }}
    >
      You are not enrolled yet.
    </motion.div>
  ) : (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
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
        <FaFileInvoice size={28} />
        <h2>Learn Mate Fee Voucher</h2>
      </div>

      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Father Name:</strong> {student.father}</p>
      <p><strong>Course:</strong> {student.course}</p>

      <hr style={{ margin: "1rem 0" }} />

      <p><strong>Monthly Fee:</strong> Rs {MONTHLY_FEE}</p>
      <p><strong>Late Fee:</strong> Rs {LATE_FEE}</p>

      <h3 style={{ marginTop: "1rem" }}>
        Total: Rs {MONTHLY_FEE + LATE_FEE}
      </h3>

      <Button
        variant="contained"
        fullWidth
        onClick={handlePrint}
        style={{
          marginTop: "1.5rem",
          background: "#6C63FF",
          fontWeight: 600,
        }}
      >
        <FaPrint style={{ marginRight: 8 }} /> Print Voucher
      </Button>
    </motion.div>
  )}
</div>


);
};

export default Fees;
