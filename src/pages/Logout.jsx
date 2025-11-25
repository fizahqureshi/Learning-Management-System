import React, { useEffect } from "react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Logout = () => {
const navigate = useNavigate();

useEffect(() => {
signOut(auth).then(() => {
toast.success("Logged out successfully!");
navigate("/login");
});
}, [navigate]);

return null;
};

export default Logout;
