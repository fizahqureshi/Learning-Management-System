import React, { useState } from "react";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { Button, TextField } from "@mui/material";
import { toast } from "react-toastify";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

const Signup = () => {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [name, setName] = useState("");
const navigate = useNavigate();

const handleSignup = async () => {
if (!name || !email || !password) {
toast.error("All fields are required!");
return;
}


try {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(userCredential.user, { displayName: name });

  toast.success("Signup successful!");
  navigate("/"); // redirect to home
} catch (err) {
  toast.error(err.message);
}


};

return (
<div style={{
display: "flex", justifyContent: "center", alignItems: "center",
height: "100vh", fontFamily: "Poppins, sans-serif", background: "#f3f5ff"
}}>
<div style={{
background: "#fff", padding: "2.8rem", borderRadius: "15px",
boxShadow: "0 15px 40px rgba(0,0,0,0.1)", width: "370px"
}}>
<h2 style={{ marginBottom: "1.5rem", fontWeight: 700 }}>Create Account</h2>


    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <FaUser />
      <TextField label="Full Name" size="small" fullWidth
        value={name} onChange={(e) => setName(e.target.value)} />
    </div>

    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: "1rem" }}>
      <FaEnvelope />
      <TextField label="Email" size="small" fullWidth
        value={email} onChange={(e) => setEmail(e.target.value)} />
    </div>

    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: "1rem" }}>
      <FaLock />
      <TextField label="Password" size="small" fullWidth type="password"
        value={password} onChange={(e) => setPassword(e.target.value)} />
    </div>

    <Button variant="contained" fullWidth
      onClick={handleSignup}
      style={{ marginTop: "1.5rem", background: "#6C63FF", fontWeight: 600 }}>
      Sign Up
    </Button>

    <p style={{ marginTop: "1.2rem", fontSize: 14, textAlign: "center" }}>
      Already have an account?{" "}
      <Link to="/login" style={{ color: "#6C63FF", fontWeight: 600 }}>
        Login
      </Link>
    </p>
  </div>
</div>


);
};

export default Signup;
