import React, { useState } from "react";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { Button, TextField } from "@mui/material";
import { toast } from "react-toastify";
import { FaEnvelope, FaLock } from "react-icons/fa";

const Login = () => {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const navigate = useNavigate();

const handleLogin = async () => {
if (!email || !password) {
toast.error("Please fill all fields!");
return;
}


try {
  await signInWithEmailAndPassword(auth, email, password);
  toast.success("Logged in successfully!");
  navigate("/");
} catch (err) {
  toast.error("Invalid email or password!");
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
<h2 style={{ marginBottom: "1.5rem", fontWeight: 700 }}>Welcome Back</h2>


    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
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
      onClick={handleLogin}
      style={{ marginTop: "1.5rem", background: "#6C63FF", fontWeight: 600 }}>
      Log In
    </Button>

    <p style={{ marginTop: "1.2rem", fontSize: 14, textAlign: "center" }}>
      Don’t have an account?{" "}
      <Link to="/signup" style={{ color: "#6C63FF", fontWeight: 600 }}>
        Sign Up
      </Link>
    </p>
  </div>
</div>


);
};

export default Login;
