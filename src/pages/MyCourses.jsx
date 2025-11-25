import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  CardActionArea,
  Button,
  Chip,
  LinearProgress,
} from "@mui/material";
import {
  FaChalkboardTeacher,
  FaBook,
  FaLaptopCode,
  FaPalette,
  FaMicroscope,
} from "react-icons/fa";
import { AiFillStar } from "react-icons/ai";
const categories = ["All", "Programming", "Design", "Marketing", "Science", "Teacher Training"];
const courses = [
  {
    id: 1,
    title: "Introduction to Python",
    description: "Learn Python programming from scratch and build real projects.",
    icon: <FaLaptopCode size={40} color="#6C63FF" />,
    rating: 4.7,
    teacher: "Sir Hamza",
    category: "Programming",
    progress: 30,
    previews: [
      "https://via.placeholder.com/300x150?text=Python+1",
      "https://via.placeholder.com/300x150?text=Python+2",
    ],
  },
  {
    id: 2,
    title: "Web Development Bootcamp",
    description: "Master HTML, CSS, JavaScript and React with hands-on projects.",
    icon: <FaLaptopCode size={40} color="#FF6584" />,
    rating: 4.8,
    teacher: "Sir Bilal",
    category: "Programming",
    progress: 50,
    previews: [
      "https://via.placeholder.com/300x150?text=WebDev+1",
      "https://via.placeholder.com/300x150?text=WebDev+2",
    ],
  },
  {
    id: 3,
    title: "Advanced React",
    description: "Deep dive into React hooks, context, and state management.",
    icon: <FaLaptopCode size={40} color="#3F51B5" />,
    rating: 4.9,
    teacher: "Sir Hamza",
    category: "Programming",
    progress: 70,
    previews: [
      "https://via.placeholder.com/300x150?text=React+1",
      "https://via.placeholder.com/300x150?text=React+2",
    ],
  },
  {
    id: 4,
    title: "JavaScript Mastery",
    description: "Learn JavaScript from basics to advanced ES6+ features.",
    icon: <FaLaptopCode size={40} color="#00C49A" />,
    rating: 4.6,
    teacher: "Sir Imran",
    category: "Programming",
    progress: 45,
    previews: [
      "https://via.placeholder.com/300x150?text=JS+1",
      "https://via.placeholder.com/300x150?text=JS+2",
    ],
  },

  // Design
  {
    id: 5,
    title: "Graphic Design Essentials",
    description: "Learn Photoshop, Illustrator, and design principles.",
    icon: <FaPalette size={40} color="#FFA500" />,
    rating: 4.5,
    teacher: "Madam Ayesha",
    category: "Design",
    progress: 70,
    previews: [
      "https://via.placeholder.com/300x150?text=Design+1",
      "https://via.placeholder.com/300x150?text=Design+2",
    ],
  },
  {
    id: 6,
    title: "UI/UX Design Masterclass",
    description: "Learn to design beautiful and functional interfaces.",
    icon: <FaPalette size={40} color="#FF4081" />,
    rating: 4.8,
    teacher: "Madam Fatima",
    category: "Design",
    progress: 60,
    previews: [
      "https://via.placeholder.com/300x150?text=UIUX+1",
      "https://via.placeholder.com/300x150?text=UIUX+2",
    ],
  },
  {
    id: 7,
    title: "Adobe Illustrator Deep Dive",
    description: "Become an expert in vector graphics using Illustrator.",
    icon: <FaPalette size={40} color="#9C27B0" />,
    rating: 4.6,
    teacher: "Sir Yusuf",
    category: "Design",
    progress: 40,
    previews: [
      "https://via.placeholder.com/300x150?text=Illustrator+1",
      "https://via.placeholder.com/300x150?text=Illustrator+2",
    ],
  },
  {
    id: 8,
    title: "Digital Marketing 101",
    description: "Learn SEO, social media marketing, and email campaigns.",
    icon: <FaBook size={40} color="#00C49A" />,
    rating: 4.6,
    teacher: "Sir Imran",
    category: "Marketing",
    progress: 50,
    previews: [
      "https://via.placeholder.com/300x150?text=Marketing+1",
      "https://via.placeholder.com/300x150?text=Marketing+2",
    ],
  },
  {
    id: 9,
    title: "Social Media Mastery",
    description: "Grow your business using social media strategies.",
    icon: <FaBook size={40} color="#FF5733" />,
    rating: 4.7,
    teacher: "Sir Zaid",
    category: "Marketing",
    progress: 30,
    previews: [
      "https://via.placeholder.com/300x150?text=Social+1",
      "https://via.placeholder.com/300x150?text=Social+2",
    ],
  },
  {
    id: 10,
    title: "Content Marketing Pro",
    description: "Create engaging content that converts.",
    icon: <FaBook size={40} color="#3F51B5" />,
    rating: 4.8,
    teacher: "Madam Amina",
    category: "Marketing",
    progress: 60,
    previews: [
      "https://via.placeholder.com/300x150?text=Content+1",
      "https://via.placeholder.com/300x150?text=Content+2",
    ],
  },
  {
    id: 11,
    title: "Physics for Beginners",
    description: "Understand the fundamentals of physics with experiments.",
    icon: <FaMicroscope size={40} color="#FF5733" />,
    rating: 4.4,
    teacher: "Dr. Zain",
    category: "Science",
    progress: 50,
    previews: [
      "https://via.placeholder.com/300x150?text=Physics+1",
      "https://via.placeholder.com/300x150?text=Physics+2",
    ],
  },
  {
    id: 12,
    title: "Chemistry Lab Basics",
    description: "Hands-on experiments to understand chemistry concepts.",
    icon: <FaMicroscope size={40} color="#00C49A" />,
    rating: 4.6,
    teacher: "Dr. Farhan",
    category: "Science",
    progress: 40,
    previews: [
      "https://via.placeholder.com/300x150?text=Chemistry+1",
      "https://via.placeholder.com/300x150?text=Chemistry+2",
    ],
  },
  {
    id: 13,
    title: "Biology Essentials",
    description: "Learn biology concepts with interactive lessons.",
    icon: <FaMicroscope size={40} color="#FF4081" />,
    rating: 4.5,
    teacher: "Dr. Sami",
    category: "Science",
    progress: 60,
    previews: [
      "https://via.placeholder.com/300x150?text=Biology+1",
      "https://via.placeholder.com/300x150?text=Biology+2",
    ],
  },
  {
    id: 14,
    title: "Teacher Training Program",
    description: "Enhance your teaching skills and classroom management techniques.",
    icon: <FaChalkboardTeacher size={40} color="#9C27B0" />,
    rating: 4.7,
    teacher: "Sir Yusuf",
    category: "Teacher Training",
    progress: 50,
    previews: [
      "https://via.placeholder.com/300x150?text=Teacher+1",
      "https://via.placeholder.com/300x150?text=Teacher+2",
    ],
  },
  {
    id: 15,
    title: "Classroom Management Tips",
    description: "Learn effective strategies to manage classrooms efficiently.",
    icon: <FaChalkboardTeacher size={40} color="#FF6584" />,
    rating: 4.6,
    teacher: "Madam Noor",
    category: "Teacher Training",
    progress: 35,
    previews: [
      "https://via.placeholder.com/300x150?text=Classroom+1",
      "https://via.placeholder.com/300x150?text=Classroom+2",
    ],
  },
  {
    id: 16,
    title: "Educational Psychology",
    description: "Understand student behavior and learning psychology.",
    icon: <FaChalkboardTeacher size={40} color="#3F51B5" />,
    rating: 4.8,
    teacher: "Sir Rafiq",
    category: "Teacher Training",
    progress: 60,
    previews: [
      "https://via.placeholder.com/300x150?text=Psychology+1",
      "https://via.placeholder.com/300x150?text=Psychology+2",
    ],
  },
];

const CoursePage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const filteredCourses =
    selectedCategory === "All"
      ? courses
      : courses.filter((course) => course.category === selectedCategory);

  return (
    <div style={{ padding: "2rem", background: "#bbd6fdff", minHeight: "100vh" }}>
      <Typography
        variant="h3"
        align="center"
        gutterBottom
        style={{ marginBottom: "2rem", fontWeight: "700", color: "#333" }}
      >
        Explore Our Courses
      </Typography>
      <motion.div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1rem",
          flexWrap: "wrap",
          marginBottom: "2rem",
        }}
        layout
      >
        {categories.map((cat) => (
          <Chip
            key={cat}
            label={cat}
            clickable
            color={selectedCategory === cat ? "primary" : "default"}
            onClick={() => setSelectedCategory(cat)}
            style={{
              fontWeight: "600",
              padding: "0.5rem 1rem",
              cursor: "pointer",
            }}
          />
        ))}
      </motion.div>
      <Grid container spacing={3}>
        <AnimatePresence>
          {filteredCourses.map((course, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={course.id}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                onHoverStart={() => setHoveredIndex(course.id)}
                onHoverEnd={() => setHoveredIndex(null)}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  style={{
                    position: "relative",
                    borderRadius: "15px",
                    overflow: "hidden",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                    background: "#fff",
                    cursor: "pointer",
                  }}
                >
                  <CardActionArea>
                    <CardContent style={{ padding: "2rem", textAlign: "center" }}>
                      <div style={{ marginBottom: "1rem" }}>{course.icon}</div>
                      <Typography
                        variant="h6"
                        gutterBottom
                        style={{ fontWeight: "700", color: "#333" }}
                      >
                        {course.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        style={{ marginBottom: "0.8rem" }}
                      >
                        {course.description}
                      </Typography>
                      <Typography
                        variant="subtitle2"
                        style={{ fontWeight: "600", color: "#555" }}
                      >
                        Teacher: {course.teacher}
                      </Typography>
                      <div style={{ marginTop: "1rem" }}>
                        <LinearProgress
                          variant="determinate"
                          value={course.progress}
                          style={{ height: "8px", borderRadius: "5px" }}
                        />
                        <Typography variant="caption" style={{ marginTop: "0.3rem" }}>
                          Progress: {course.progress}%
                        </Typography>
                      </div>
                    </CardContent>
                    <AnimatePresence>
                      {hoveredIndex === course.id && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.95 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            background:
                              "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.85) 100%)",
                            color: "#fff",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            padding: "1rem",
                            textAlign: "center",
                          }}
                        >
                          <Typography
                            variant="h6"
                            style={{ fontWeight: "700", marginBottom: "0.5rem" }}
                          >
                            {course.title}
                          </Typography>
                          <Typography variant="body2" style={{ marginBottom: "1rem" }}>
                            Quick preview of the course content.
                          </Typography>
                          <div
                            style={{
                              display: "flex",
                              gap: "0.5rem",
                              overflowX: "auto",
                              marginBottom: "1rem",
                            }}
                          >
                            {course.previews.map((img, i) => (
                              <img
                                key={i}
                                src={img}
                                alt={`preview-${i}`}
                                style={{
                                  width: "80px",
                                  height: "50px",
                                  objectFit: "cover",
                                  borderRadius: "5px",
                                }}
                              />
                            ))}
                          </div>

                          <Button
                            variant="contained"
                            color="secondary"
                            style={{
                              borderRadius: "8px",
                              textTransform: "none",
                              background: "#FF4081",
                            }}
                          >
                            Start Learning
                          </Button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardActionArea>
                  <CardContent
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                      paddingTop: "0",
                      paddingBottom: "1rem",
                    }}
                  >
                    <AiFillStar color="#FFD700" />
                    <Typography variant="body2">{course.rating}</Typography>
                  </CardContent>
                </motion.div>
              </motion.div>
            </Grid>
          ))}
        </AnimatePresence>
      </Grid>
    </div>
  );
};

export default CoursePage;
