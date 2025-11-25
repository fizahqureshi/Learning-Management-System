 import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Drawer,
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { IoSchoolSharp } from "react-icons/io5";
import { AiOutlineBell } from "react-icons/ai";
import { MdOutlineChat } from "react-icons/md";
import { FaUserPlus } from "react-icons/fa";
import { motion } from "framer-motion";
import styles from "./Navbar.module.css";
import { notifications } from "../../data/notifications";

const Navbar = () => {
  const navigate = useNavigate();

  const [openDrawer, setOpenDrawer] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const menuOpen = Boolean(anchorEl);

  return (
    <nav className={styles.navbar}>
      <div className={styles.logoContainer} onClick={() => navigate("/")}>
        <motion.div whileHover={{ scale: 1.08 }} transition={{ duration: 0.2 }}>
          <IoSchoolSharp size={28} color="#fff" />
        </motion.div>
        <span className={styles.logoText}>Learn Mate</span>
      </div>
      <div className={styles.rightSection}>
        <motion.button
          className={styles.enrollmentBtn}
          onClick={() => navigate("/admission")}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <FaUserPlus size={16} />
          <span>Start Enrollment</span>
        </motion.button>
        <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }}>
          <IconButton onClick={() => setOpenDrawer(true)}>
            <AiOutlineBell size={22} color="#fff" />
          </IconButton>
        </motion.div>
        <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }}>
          <IconButton onClick={() => navigate("/chat")}>
            <MdOutlineChat size={22} color="#fff" />
          </IconButton>
        </motion.div>
        <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.2 }}>
          <Avatar
            sx={{ cursor: "pointer", width: 36, height: 36 }}
            onClick={(e) => setAnchorEl(e.currentTarget)}
          />
        </motion.div>
        <Menu
          anchorEl={anchorEl}
          open={menuOpen}
          onClose={() => setAnchorEl(null)}
        >
          <MenuItem onClick={() => setAnchorEl(null)}>Profile</MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>Settings</MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>Logout</MenuItem>
        </Menu>
      </div>
      <Drawer
        anchor="right"
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
      >
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className={styles.drawerContent}
        >
          <h3 className={styles.drawerTitle}>Notifications</h3>
          <List>
            {notifications.map((note, index) => (
              <ListItem key={index}>
                <ListItemText primary={note} />
              </ListItem>
            ))}
          </List>
        </motion.div>
      </Drawer>
    </nav>
  );
};

export default Navbar;
