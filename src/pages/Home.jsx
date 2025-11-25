import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Button, IconButton } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { FaChalkboardTeacher, FaBook, FaLaptopCode, FaGraduationCap, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";

const stats = [
  { label: "Students", value: 12500 },
  { label: "Teachers", value: 120 },
  { label: "Hours Content", value: 8500 },
  { label: "Certificates", value: 9500 },
];
const highlights = [
  { icon: <FaLaptopCode size={50} color="#6C63FF" />, title: "Expert Instructors", desc: "Learn from industry pros." },
  { icon: <FaGraduationCap size={50} color="#FF4081" />, title: "Flexible Learning", desc: "Learn at your pace." },
  { icon: <FaBook size={50} color="#00C49A" />, title: "Certificates", desc: "Showcase your skills." },
  { icon: <FaChalkboardTeacher size={50} color="#FFA500" />, title: "Community Support", desc: "Join our learning network." },
];

const testimonials = [
  { name: "Ali", text: "Learn Mate changed my life! The courses are amazing." },
  { name: "Sara", text: "Teaching here is very smooth and rewarding." },
  { name: "Hamza", text: "I love the interactive learning experience." },
  { name: "Fatima", text: "The platform is user-friendly and professional." },
  { name: "Omar", text: "Highly recommended for both teachers and students." },
];
const chartData = [
  { month: "Jan", users: 400 },
  { month: "Feb", users: 700 },
  { month: "Mar", users: 1200 },
  { month: "Apr", users: 1500 },
  { month: "May", users: 2000 },
];
const Home = () => {
  const navigate = useNavigate();
  const testimonialRef = useRef(null);

  const scrollTestimonials = (direction) => {
    if (testimonialRef.current) {
      testimonialRef.current.scrollBy({
        left: direction === "left" ? -320 : 320,
        behavior: "smooth",
      });
    }
  };

  const heading = "Learn Mate";
  const subheading = "Learn. Teach. Grow.";
  const letters = heading.split("");

  return (
    <div style={{ fontFamily: "Poppins, sans-serif", overflowX: "hidden" }}>
        <div style={{
        height: "90vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f7f9fc",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
    
        <motion.h1 style={{ display: "flex", fontSize: "4rem", fontWeight: 700, gap: "0.3rem", flexWrap: "wrap" }}>
          {letters.map((letter, i) => (
            <motion.span key={i} initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.08, type: "spring", stiffness: 300 }}>
              {letter}
            </motion.span>
          ))}
        </motion.h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }} style={{ position: "relative", marginTop: "1rem" }}>
          <p style={{ fontSize: "1.5rem", color: "#555", marginBottom: "0.5rem" }}>{subheading}</p>
          <motion.div 
            initial={{ width: 0 }} 
            animate={{ width: "60%" }} 
            transition={{ delay: 1, duration: 1 }} 
            style={{ height: "3px", background: "#6C63FF", margin: "0 auto", borderRadius: "2px" }}
          />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.8 }} style={{ display: "flex", gap: "1rem", marginTop: "2rem", flexWrap: "wrap" }}>
          <Button
            variant="contained"
            style={{ background: "#6C63FF", color: "#fff", fontWeight: 600, borderRadius: "10px", padding: "0.8rem 2.5rem" }}
            onClick={() => navigate("/addmission")}
          >
            Join as Student
          </Button>
          <Button
            variant="outlined"
            style={{ color: "#6C63FF", borderColor: "#6C63FF", fontWeight: 600, borderRadius: "10px", padding: "0.8rem 2.5rem" }}
            onClick={() => navigate("/addmission")}
          >
            Apply as Teacher
          </Button>
        </motion.div>
      </div>
      <div style={{ padding: "4rem 2rem", background: "#fff" }}>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ textAlign: "center", marginBottom: "2rem", fontWeight: 700 }}>
          Our Mission
        </motion.h2>
        <p style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center", color: "#555", fontSize: "1.2rem" }}>
          At Learn Mate, our mission is to empower learners and teachers by providing a professional, intuitive, and interactive platform. We focus on knowledge sharing, career growth, and community building.
        </p>
      </div>
      <div style={{ padding: "4rem 2rem", background: "#f5f7fa" }}>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ textAlign: "center", marginBottom: "3rem", fontWeight: 700 }}>
          Why Learn Mate?
        </motion.h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "2rem" }}>
          {highlights.map((h, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05, rotateY: 5, boxShadow: "0 15px 35px rgba(0,0,0,0.15)" }} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i*0.2 }} style={{ background: "#fff", borderRadius: "20px", padding: "2rem", textAlign: "center", cursor: "pointer" }}>
              <div style={{ marginBottom: "1rem" }}>{h.icon}</div>
              <h3 style={{ marginBottom: "1rem", fontWeight: 700 }}>{h.title}</h3>
              <p style={{ color: "#555" }}>{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "4rem 2rem", background: "#6C63FF", color: "#fff", flexWrap: "wrap", gap: "2rem" }}>
        {stats.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i*0.2 }} style={{ textAlign: "center" }}>
            <motion.h2 style={{ fontSize: "2.5rem", marginBottom: "0.5rem", fontWeight: 700 }}>{s.value.toLocaleString()}</motion.h2>
            <p style={{ fontWeight: 600 }}>{s.label}</p>
          </motion.div>
        ))}
      </div>
      <div style={{ padding: "4rem 2rem", background: "#fff", position: "relative" }}>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ textAlign: "center", marginBottom: "3rem", fontWeight: 700 }}>
          What People Say
        </motion.h2>
        <IconButton onClick={() => scrollTestimonials("left")} style={{ position: "absolute", top: "50%", left: 10, transform: "translateY(-50%)", background: "#6C63FF", color: "#fff" }}>
          <FaChevronLeft />
        </IconButton>
        <IconButton onClick={() => scrollTestimonials("right")} style={{ position: "absolute", top: "50%", right: 10, transform: "translateY(-50%)", background: "#6C63FF", color: "#fff" }}>
          <FaChevronRight />
        </IconButton>
        <div ref={testimonialRef} style={{ display: "flex", overflowX: "auto", gap: "2rem", scrollBehavior: "smooth", padding: "1rem 0", scrollbarWidth: "none" }}>
          {testimonials.map((t, i) => (
            <motion.div key={i} whileHover={{ scale: 1.03, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }} style={{ minWidth: "300px", flex: "0 0 auto", background: "#f5f5f5", borderRadius: "15px", padding: "2rem", textAlign: "center" }}>
              <p style={{ fontStyle: "italic" }}>"{t.text}"</p>
              <h4 style={{ marginTop: "1rem", fontWeight: 700 }}>{t.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
      <div style={{ padding: "4rem 2rem", background: "#EDE7F6" }}>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ textAlign: "center", marginBottom: "3rem", fontWeight: 700 }}>
          Platform Growth
        </motion.h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <Line type="monotone" dataKey="users" stroke="#6C63FF" strokeWidth={3} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ padding: "4rem 2rem", background: "#fff" }}>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ textAlign: "center", marginBottom: "3rem", fontWeight: 700 }}>
          Platform Features
        </motion.h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "2rem" }}>
          {["Interactive Lessons", "Progress Tracking", "Certification", "Community Support"].map((feat, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i*0.2 }} style={{ background: "#f5f5f5", borderRadius: "15px", padding: "2rem", textAlign: "center" }}>
              <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>{feat}</h3>
              <p style={{ color: "#555" }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur et est sed felis placerat.</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
