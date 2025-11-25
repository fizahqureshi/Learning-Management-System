import React, { useState, useRef } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";
import {
  IoSchoolSharp,
  IoBookOutline,
  IoListOutline,
  IoPeopleOutline,
  IoBarChartOutline,
  IoDocumentTextOutline,
  IoCalendarOutline,
  IoChatboxEllipsesOutline,
  IoOptionsOutline,
  IoLogOutOutline,
  IoPersonOutline,
  IoBuildOutline,
} from "react-icons/io5";
import { RiFilePaperLine } from "react-icons/ri";
import { FaChalkboardTeacher } from "react-icons/fa";
import { BiChevronRight, BiChevronLeft } from "react-icons/bi";

const Sidebar = ({ pinned, setPinned }) => {
  const [hovered, setHovered] = useState(false);
  const [studentOpen, setStudentOpen] = useState(false);
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const mobileOverlayRef = useRef(null);

  const expanded = pinned || hovered;
// For mobile overlay (width <= 768), pinned acts as visible overlay
// Toggle pin state
  const togglePinned = (e) => {
    e.stopPropagation();
    setPinned(!pinned);
  };

// When clicked on a link on mobile, close the overlay
  const handleMobileLinkClick = () => {
    if (window.innerWidth <= 768) setPinned(false);
  };

  return (
    <>
      <aside
        className={`${styles.sidebar} ${expanded ? styles.open : ""}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-hidden={false}
        style={{ top: 64 }} /* starts below navbar */
      >
        <div className={styles.topArea}>
          <div className={styles.brand}>
            <IoSchoolSharp size={20} />
            {expanded && <span className={styles.brandText}>Learn Mate</span>}
          </div>
          <button
            onClick={togglePinned}
            className={styles.toggleBtn}
            aria-label={pinned ? "Collapse sidebar" : "Open sidebar"}
          >
            {expanded ? <BiChevronLeft size={20} /> : <BiChevronRight size={20} />}
          </button>
        </div>

        <nav className={styles.menu}>
          <div className={styles.section}>
            <button
              className={styles.sectionHeader}
              onClick={() => setStudentOpen(!studentOpen)}
              aria-expanded={studentOpen}
            >
              <div className={styles.iconLabel}>
                <IoPersonOutline size={18} />
                {expanded && <span>Student</span>}
              </div>
              {expanded && <span className={styles.chev}>{studentOpen ? "▾" : "▸"}</span>}
            </button>

            <div className={`${styles.subMenu} ${studentOpen ? styles.subOpen : ""}`}>
              <NavLink onClick={handleMobileLinkClick} to="/my-courses" className={styles.link}>
                <IoBookOutline size={16} />
                {expanded && <span>My Courses</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/tasks" className={styles.link}>
                <RiFilePaperLine size={16} />
                {expanded && <span>Tasks & Assignments</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/students" className={styles.link}>
                <IoPeopleOutline size={16} />
                {expanded && <span>Student List</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/student-dashboard" className={styles.link}>
                <IoBarChartOutline size={16} />
                {expanded && <span>Student Dashboard</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/fees" className={styles.link}>
                <IoDocumentTextOutline size={16} />
                {expanded && <span>Fees</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/exam-schedule" className={styles.link}>
                <IoCalendarOutline size={16} />
                {expanded && <span>Exam Schedule</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/grades" className={styles.link}>
                <IoBarChartOutline size={16} />
                {expanded && <span>Grades</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/notes" className={styles.link}>
                <IoDocumentTextOutline size={16} />
                {expanded && <span>Notes</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/live-session" className={styles.link}>
                <IoChatboxEllipsesOutline size={16} />
                {expanded && <span>Live Session</span>}
              </NavLink>
            </div>
          </div>
          <div className={styles.section}>
            <button
              className={styles.sectionHeader}
              onClick={() => setTeacherOpen(!teacherOpen)}
              aria-expanded={teacherOpen}
            >
              <div className={styles.iconLabel}>
                <FaChalkboardTeacher size={18} />
                {expanded && <span>Teacher</span>}
              </div>
              {expanded && <span className={styles.chev}>{teacherOpen ? "▾" : "▸"}</span>}
            </button>

            <div className={`${styles.subMenu} ${teacherOpen ? styles.subOpen : ""}`}>
              <NavLink onClick={handleMobileLinkClick} to="/teacher-list" className={styles.link}>
                <IoListOutline size={16} />
                {expanded && <span>Teacher List</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/syllabus" className={styles.link}>
                <IoBookOutline size={16} />
                {expanded && <span>Syllabus</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/salary" className={styles.link}>
                <IoDocumentTextOutline size={16} />
                {expanded && <span>Salary</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/teacher-dashboard" className={styles.link}>
                <IoBarChartOutline size={16} />
                {expanded && <span>Teacher Dashboard</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/teacher-notes" className={styles.link}>
                <IoDocumentTextOutline size={16} />
                {expanded && <span>Notes</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/teacher-grades" className={styles.link}>
                <IoBarChartOutline size={16} />
                {expanded && <span>Grades</span>}
              </NavLink>
              <NavLink onClick={handleMobileLinkClick} to="/teacher-live-session" className={styles.link}>
                <IoChatboxEllipsesOutline size={16} />
                {expanded && <span>Live Session</span>}
              </NavLink>
            </div>
          </div>
          <div className={styles.section}>
            <NavLink onClick={handleMobileLinkClick} to="/admin" className={styles.linkSimple}>
              <IoBuildOutline size={18} />
              {expanded && <span>Admin</span>}
            </NavLink>
          </div>
        </nav>
        <div className={styles.bottom}>
          <NavLink onClick={handleMobileLinkClick} to="/settings" className={styles.link}>
            <IoOptionsOutline size={18} />
            {expanded && <span>Settings</span>}
          </NavLink>
          <NavLink onClick={handleMobileLinkClick} to="/logout" className={styles.link}>
            <IoLogOutOutline size={18} />
            {expanded && <span>Logout</span>}
          </NavLink>
        </div>
      </aside>
      {pinned && window.innerWidth <= 768 && (
        <div
          ref={mobileOverlayRef}
          className={styles.mobileOverlay}
          onClick={() => setPinned(false)}
        />
      )}
    </>
  );
};

export default Sidebar;

