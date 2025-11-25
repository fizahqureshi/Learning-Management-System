import React from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import { motion } from "framer-motion";

const Admin = () => {
  const stats = [
    { label: "Total Students", value: 250 },
    { label: "Total Courses", value: 18 },
    { label: "Total Earnings", value: "Rs. 150,000" },
  ];

  return (
    <div style={{ padding: "30px" }}>
      <Typography variant="h4" style={{ fontWeight: "bold", marginBottom: "20px" }}>
        Admin Dashboard Muhammad Ahmed
      </Typography>

      <Grid container spacing={3}>
        {stats.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <Card
                style={{
                  borderRadius: "12px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                }}
              >
                <CardContent>
                  <Typography
                    variant="h6"
                    style={{ fontWeight: "600", marginBottom: "8px" }}
                  >
                    {item.label}
                  </Typography>
                  <Typography variant="h5" style={{ color: "#1976d2", fontWeight: "bold" }}>
                    {item.value}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Admin;
