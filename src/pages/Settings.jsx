import React, { useState } from "react";
import { Box, Grid, Card, CardContent, Typography, TextField, Button, Switch, FormControlLabel } from "@mui/material";
import { motion } from "framer-motion";

const Setting = () => {
  const [notifications, setNotifications] = useState(true);

  return (
    <Box sx={{ padding: "30px" }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Settings
      </Typography>

      <Grid container spacing={3}>

        <Grid item xs={12} md={6}>
          <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
            <Card sx={{ borderRadius: 3, p: 2, boxShadow: 4 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={600} mb={2}>
                  Profile Information
                </Typography>
                <TextField label="Full Name" fullWidth margin="normal" defaultValue="Mohammad Ahmed" />
                <TextField label="Email" fullWidth margin="normal" defaultValue="m.ahmed@example.com" />
                <Button variant="contained" color="primary" sx={{ mt: 2 }}>
                  Update Profile
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

  
        <Grid item xs={12} md={6}>
          <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
            <Card sx={{ borderRadius: 3, p: 2, boxShadow: 4 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={600} mb={2}>
                  Change Password
                </Typography>
                <TextField label="Current Password" type="password" fullWidth margin="normal" />
                <TextField label="New Password" type="password" fullWidth margin="normal" />
                <TextField label="Confirm Password" type="password" fullWidth margin="normal" />
                <Button variant="contained" color="secondary" sx={{ mt: 2 }}>
                  Update Password
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
        <Grid item xs={12} md={6}>
          <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
            <Card sx={{ borderRadius: 3, p: 2, boxShadow: 4 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={600} mb={2}>
                  Notifications
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={notifications}
                      onChange={(e) => setNotifications(e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Enable Notifications"
                />
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Setting;
