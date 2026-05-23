import React, { useContext } from "react";
import { Box, AppBar, Toolbar, Typography, Avatar, Button, IconButton } from "@mui/material";
import { Outlet, useNavigate } from "react-router-dom";
import LogoutIcon from "@mui/icons-material/Logout";
import JobSeekerSidebar from "./JobSeekerSidebar";
import { AuthContext } from "../context/AuthContext";

const drawerWidth = 260;

const JobSeekerLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f1f5f9" }}>

      <JobSeekerSidebar drawerWidth={drawerWidth} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: `${drawerWidth}px`,
        }}
      >
        {/* Header with User Name and Logout */}
        <AppBar position="static" sx={{ bgcolor: "#fff", color: "#1e293b", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <Toolbar sx={{ justifyContent: "flex-end", py: 1 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Avatar sx={{ bgcolor: "#3b82f6", width: 36, height: 36, fontSize: "1rem" }}>
                  {user?.name?.charAt(0) || "J"}
                </Avatar>
                <Typography variant="subtitle1" sx={{ fontWeight: "bold", color: "#1e293b" }}>
                  {user?.name || "Job Seeker"}
                </Typography>
              </Box>
              <Button
                variant="outlined"
                startIcon={<LogoutIcon />}
                onClick={handleLogout}
                sx={{
                  borderColor: "#e2e8f0",
                  color: "#64748b",
                  "&:hover": {
                    borderColor: "#ef4444",
                    color: "#ef4444",
                    bgcolor: "rgba(239,68,68,0.1)",
                  },
                }}
              >
                Logout
              </Button>
            </Box>
          </Toolbar>
        </AppBar>

        {/* Page Content */}
        <Box sx={{ p: 4 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default JobSeekerLayout;
