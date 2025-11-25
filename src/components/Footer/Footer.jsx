import React from "react";
import {
FaGraduationCap,
FaFacebook,
FaInstagram,
FaTwitter,
FaLinkedin,
} from "react-icons/fa";
const Footer = () => {
const year = new Date().getFullYear();
const styles = {
footer: {
width: "100%",
background: "#0b1a36",
color: "#fff",
padding: "50px 0 20px",
marginTop: "50px",
},
container: {
maxWidth: "1300px",
margin: "auto",
display: "flex",
flexWrap: "wrap",
gap: "35px",
padding: "0 25px",
},
column: {
flex: 1,
minWidth: "230px",
},
brandRow: {
display: "flex",
alignItems: "center",
gap: "10px",
},
description: {
margin: "10px 0",
opacity: 0.8,
lineHeight: 1.5,
},
heading: {
marginBottom: "10px",
fontSize: "18px",
borderLeft: "3px solid #596c9e",
paddingLeft: "8px",
},
linkList: {
listStyle: "none",
margin: 0,
padding: 0,
},
linkItem: {
margin: "6px 0",
cursor: "pointer",
textDecoration: "none",
display: "inline-block",
},
socialRow: {
marginTop: "10px",
display: "flex",
gap: "12px",
},
bottomBar: {
textAlign: "center",
marginTop: "25px",
paddingTop: "12px",
borderTop: "1px solid rgba(255,255,255,0.1)",
opacity: 0.7,
fontSize: "14px",
},
};
return ( <footer style={styles.footer}>
 <style>
{`           footer a {
            color: #d2dcff;
            transition: 0.3s;
          }
          footer a:hover {
            color: #ffffff;
            transform: translateX(4px);
          }
          footer .social-icon:hover {
            transform: scale(1.2);
            color: #ffffff;
          }
        `} </style>


  <div style={styles.container}>
    <div style={styles.column}>
      <div style={styles.brandRow}>
        <FaGraduationCap size={28} />
        <h3 style={{ margin: 0 }}>Learn Mate</h3>
      </div>

      <p style={styles.description}>
        Learn. Teach. Grow. A modern LMS for students and educators.
      </p>

      <div style={styles.socialRow}>
        <a className="social-icon" style={styles.linkItem}>
          <FaFacebook size={20} />
        </a>
        <a className="social-icon" style={styles.linkItem}>
          <FaInstagram size={20} />
        </a>
        <a className="social-icon" style={styles.linkItem}>
          <FaTwitter size={20} />
        </a>
        <a className="social-icon" style={styles.linkItem}>
          <FaLinkedin size={20} />
        </a>
      </div>
    </div>
    <div style={styles.column}>
      <h4 style={styles.heading}>Quick Links</h4>
      <ul style={styles.linkList}>
        <li>
          <a href="/student-dashboard" style={styles.linkItem}>
            Dashboard
          </a>
        </li>
        <li>
          <a href="/my-courses" style={styles.linkItem}>
            My Courses
          </a>
        </li>
        <li>
          <a href="/notes" style={styles.linkItem}>
            Notes
          </a>
        </li>
        <li>
          <a href="/live-session" style={styles.linkItem}>
            Live Classes
          </a>
        </li>
        <li>
          <a href="/grades" style={styles.linkItem}>
            Grades
          </a>
        </li>
      </ul>
    </div>
    <div style={styles.column}>
      <h4 style={styles.heading}>Resources</h4>
      <ul style={styles.linkList}>
        <li>
          <a style={styles.linkItem}>Announcements</a>
        </li>
        <li>
          <a style={styles.linkItem}>Help Center</a>
        </li>
        <li>
          <a style={styles.linkItem}>Knowledge Base</a>
        </li>
        <li>
          <a style={styles.linkItem}>Community</a>
        </li>
      </ul>
    </div>
    <div style={styles.column}>
      <h4 style={styles.heading}>Contact</h4>
      <ul style={styles.linkList}>
        <li style={{ margin: "6px 0" }}>support@learnmate.com</li>
        <li style={{ margin: "6px 0" }}>+92-123-456789</li>
        <li style={{ margin: "6px 0" }}>Karachi, Pakistan</li>
      </ul>
    </div>
  </div>

  <div style={styles.bottomBar}>
    © {year} Learn Mate | All Rights Reserved
  </div>
</footer>


);
};

export default Footer;
