import React from "react";
import { FaComments } from "react-icons/fa";

const ChatButton = () => {
return (
<a
href="/chat"
style={{
position: "fixed",
bottom: 22,
right: 22,
background: "#3b82f6",
color: "#fff",
borderRadius: "50%",
padding: "16px",
cursor: "pointer",
display: "flex",
justifyContent: "center",
alignItems: "center",
boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
transition: "0.2s",
zIndex: 9999,
}}
> <FaComments size={23} /> </a>
);
};

export default ChatButton;
