import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, Button } from "@mui/material";
import { FaVideo, FaCalendarAlt } from "react-icons/fa";

const LiveSession = ({ sessions }) => {
  const [internalSessions, setInternalSessions] = useState([]);

  const realSessions = sessions || internalSessions;

  useEffect(() => {
    if (!sessions) {
      setInternalSessions([
        { id: 1, title: "Web Dev Live Class", date: "2025-01-05", time: "14:00", link: "#" },
      ]);
    }
  }, [sessions]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        padding: "20px",
        maxWidth: "900px",
        margin: "auto",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "28px", fontWeight: "700", display: "flex", alignItems: "center", gap: "10px" }}>
        <FaVideo /> Live Classes
      </h1>
      <p style={{ marginTop: "6px", color: "#555", fontSize: "14px" }}>
        Join your scheduled live lessons, workshops and Q&A sessions.
      </p>

      {realSessions.length === 0 ? (
        <p style={{ color: "#777", marginTop: "20px" }}>
          No live sessions scheduled.
        </p>
      ) : (
        realSessions.map((s) => (
          <motion.div
            key={s.id}
            whileHover={{ scale: 1.02 }}
            style={{
              marginTop: "15px",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <Card>
              <CardContent>
                <h3 style={{ fontSize: "18px", fontWeight: "600" }}>{s.title}</h3>
                <p style={{ margin: "4px 0", display: "flex", alignItems: "center", gap: "6px" }}>
                  <FaCalendarAlt /> {s.date} • {s.time}
                </p>

                <Button
                  variant="contained"
                  style={{ marginTop: "8px", background: "#22c55e", textTransform: "none" }}
                  onClick={() => window.open(s.link, "_blank")}
                >
                  Join Session
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))
      )}
    </motion.div>
  );
};

export default LiveSession;
