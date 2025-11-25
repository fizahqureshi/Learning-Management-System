import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, TextField, Button, Chip } from "@mui/material";
import { FaUser, FaRobot } from "react-icons/fa";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
const ChatPage = () => {
const [messages, setMessages] = useState([
    { id: Date.now(), text: "Hello! How can I assist you today?", sender: "ai" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const suggestions = [
    "How can I pay my fees?",
    "How to see attendance?",
    "Where to see results?",
    "How to join live class?",
  ];

  const scrollToBottom = () => chatEndRef.current?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => scrollToBottom(), [messages]);

  const getAIResponse = (text) => {
    const msg = text.toLowerCase();
    if (msg.includes("fee")) return "You can pay your fees online via the Payments section.";
    if (msg.includes("attendance")) return "Check your attendance in the 'Attendance' tab on your dashboard.";
    if (msg.includes("result")) return "Results are in the 'Results' section once you log in.";
    if (msg.includes("live class")) return "Join live classes via the 'Live Class' link in your schedule.";
    return "Sorry, I didn't understand that. Can you rephrase?";
  };

  const callAI = async (text) => {
    await new Promise((r) => setTimeout(r, 800));
    return getAIResponse(text);
  };

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg = { id: Date.now() + Math.random(), text: trimmed, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    const reply = await callAI(trimmed);
    const botMsg = { id: Date.now() + Math.random(), text: reply, sender: "ai" };
    setMessages((prev) => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <div className="container py-4" style={{ maxWidth: "700px" }}>
      <h3 className="fw-bold mb-3">Chat with Learn Mate AI</h3>

      <Card style={{ height: "350px", overflowY: "auto", borderRadius: "14px", background: "#f5f7fb", padding: "10px", boxShadow: "0 3px 10px rgba(0,0,0,0.08)" }}>
        {messages.map((msg, i) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: i * 0.05 }}
            style={{ display: "flex", justifyContent: msg.sender === "user" ? "flex-end" : "flex-start", marginBottom: "10px" }}
          >
            <Card style={{ maxWidth: "70%", background: msg.sender === "user" ? "#3b82f6" : "#fff", color: msg.sender === "user" ? "#fff" : "#000", borderRadius: "12px", padding: "5px 8px", boxShadow: "0 2px 6px rgba(0,0,0,0.15)" }}>
              <CardContent style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px" }}>
                {msg.sender === "user" ? <FaUser size={15} /> : <FaRobot size={15} />}
                <span style={{ fontSize: "0.85rem" }}>{msg.text}</span>
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: "flex", justifyContent: "flex-start", marginBottom: "10px" }}>
            <Card style={{ maxWidth: "40%", background: "#fff", color: "#000", borderRadius: "12px", padding: "5px 8px", boxShadow: "0 2px 6px rgba(0,0,0,0.15)" }}>
              <CardContent style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px" }}>
                <FaRobot size={15} />
                <div style={{ display: "flex", gap: 3 }}>
                  <span className="dot" style={{ width: 6, height: 6, background: "#333", borderRadius: "50%", animation: "blink 1s infinite" }}></span>
                  <span className="dot" style={{ width: 6, height: 6, background: "#333", borderRadius: "50%", animation: "blink 1s infinite 0.2s" }}></span>
                  <span className="dot" style={{ width: 6, height: 6, background: "#333", borderRadius: "50%", animation: "blink 1s infinite 0.4s" }}></span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <div ref={chatEndRef} />
      </Card>

      <div className="d-flex mt-3 gap-2">
        <TextField
          fullWidth
          size="small"
          placeholder="Ask something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
        />
        <Button style={{ background: "#3b82f6", textTransform: "none" }} variant="contained" onClick={() => sendMessage(input)} disabled={loading || !input.trim()}>Send</Button>
      </div>

      <div className="mt-3 d-flex flex-wrap gap-2">
        {suggestions.map((sug, i) => (
          <Chip key={i} label={sug} onClick={() => sendMessage(sug)} style={{ background: "#e6e9f2", padding: 4, fontSize: "0.78rem", cursor: "pointer" }} />
        ))}
      </div>

      <style>{`
        @keyframes blink {
          0%, 80%, 100% { opacity: 0; }
          40% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};
export default ChatPage;
