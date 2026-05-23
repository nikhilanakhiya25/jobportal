import React, { useState, useContext } from "react";
import { 
  AppBar, Toolbar, IconButton, Typography, Box, TextField, InputAdornment,
  Avatar, Menu, MenuItem, Badge, Divider, Button, Popover, Paper, useMediaQuery, useTheme,
  Stack
} from "@mui/material";
import {
  Menu as MenuIcon, Search as SearchIcon, Notifications as NotificationsIcon,
  DarkMode, LightMode, Person, Settings, Logout, Work as WorkIcon
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";
import { JobSearchContext } from "../context/JobSearchContext";

export default function Navbar() {
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);
  const { logout, user } = useContext(AuthContext);
  const { handleSearch } = useContext(JobSearchContext);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [searchQuery, setSearchQuery] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMenuEl, setMobileMenuEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);

  const profileMenuOpen = Boolean(anchorEl);
  const mobileMenuOpen = Boolean(mobileMenuEl);

  const handleProfileClick = (event) => setAnchorEl(event.currentTarget);
  const handleMobileMenuClick = (event) => setMobileMenuEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleMobileClose = () => setMobileMenuEl(null);
  const handleNotificationClick = (event) => setNotificationAnchor(event.currentTarget);

  const handleLogout = () => {
    logout();
    navigate("/login");
    handleClose();
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      handleSearch(searchQuery);
    }
  };

  const navItems = [
    { label: 'Home', path: '/', icon: null },
    { label: 'Jobs', path: '/jobs', icon: <WorkIcon /> },
    { label: 'Companies', path: '/companies', icon: null },
  ];

  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'background.default', color: 'text.primary', borderBottom: 1, borderColor: 'divider' }}>
      <Toolbar sx={{ maxWidth: 1400, mx: 'auto', width: '100%' }}>
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', mr: 2 }} onClick={() => navigate('/')}>
          <WorkIcon sx={{ fontSize: 32, color: 'primary.main', mr: 1 }} />
          <Typography variant="h5" fontWeight={700} sx={{
            background: 'linear-gradient(135deg, primary.main 0%, secondary.main 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            JobPortal
          </Typography>
        </Box>

        {/* Desktop Search Bar */}
        {!isMobile && (
          <Box sx={{ flexGrow: 1, mx: 4, maxWidth: 500 }}>
            <form onSubmit={handleSearchSubmit}>
              <TextField
                fullWidth
                placeholder="Search jobs, companies, keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: 'action.active' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ 
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                    bgcolor: 'background.paper',
                  }
                }}
              />
            </form>
          </Box>
        )}

        {/* Desktop Navigation */}
        {!isMobile && (
          <Stack direction="row" spacing={1.5} sx={{ mr: 2 }}>
            {navItems.map((item) => (
              <Button
                key={item.label}
                onClick={() => navigate(item.path)}
                sx={{ textTransform: 'none', fontWeight: 500 }}
              >
                {item.label}
              </Button>
            ))}
          </Stack>
        )}

        {/* Right side actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton onClick={handleNotificationClick} color="action">
            <Badge badgeContent={3} color="primary">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          <IconButton onClick={toggleDarkMode} color="action" title="Toggle theme">
            {darkMode ? <LightMode /> : <DarkMode />}
          </IconButton>

          {isMobile ? (
            <IconButton onClick={handleMobileMenuClick} color="action">
              <MenuIcon />
            </IconButton>
          ) : (
            <IconButton onClick={handleProfileClick} color="action">
              <Avatar sx={{ width: 36, height: 36 }} src={user?.avatar}>
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </Avatar>
            </IconButton>
          )}
        </Box>
      </Toolbar>

      {/* Profile Menu */}
      <Popover
        open={profileMenuOpen}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        sx={{ mt: 1 }}
      >
        <Box sx={{ p: 2, minWidth: 200 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, p: 1 }}>
            <Avatar sx={{ width: 48, height: 48 }} src={user?.avatar}>
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </Avatar>
            <Box>
              <Typography variant="body1" fontWeight={500}>
                {user?.name || 'User'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.role || 'Job Seeker'}
              </Typography>
            </Box>
          </Box>
          <Divider />
          <MenuItem onClick={() => { navigate('/jobseeker/profile'); handleClose(); }}>
            <Person sx={{ mr: 2 }} /> Profile
          </MenuItem>
          <MenuItem onClick={() => { navigate('/jobseeker/profile'); handleClose(); }}>
            <Settings sx={{ mr: 2 }} /> Settings
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout}>
            <Logout sx={{ mr: 2 }} /> Logout
          </MenuItem>
        </Box>
      </Popover>

      {/* Mobile Menu */}
      <Popover
        open={mobileMenuOpen}
        anchorEl={mobileMenuEl}
        onClose={handleMobileClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        sx={{ mt: 1 }}
      >
        <Box sx={{ p: 2, minWidth: 250 }}>
          {/* Search on mobile */}
          <Paper component="form" onSubmit={handleSearchSubmit} sx={{ p: 2, mb: 2, borderRadius: 2 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search jobs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>,
              }}
            />
          </Paper>
          {navItems.map((item) => (
            <MenuItem key={item.label} onClick={() => { navigate(item.path); handleMobileClose(); }}>
              {item.icon}
              {item.label}
            </MenuItem>
          ))}
          <Divider sx={{ my: 1 }} />
          <MenuItem onClick={() => { navigate('/jobseeker/profile'); handleMobileClose(); }}>
            <Person sx={{ mr: 2 }} /> Profile
          </MenuItem>
          <MenuItem onClick={handleLogout}>
            <Logout sx={{ mr: 2 }} /> Logout
          </MenuItem>
        </Box>
      </Popover>

      {/* Notifications */}
      <Popover
        open={Boolean(notificationAnchor)}
        anchorEl={notificationAnchor}
        onClose={() => setNotificationAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        sx={{ mt: 1 }}
      >
        <Box sx={{ p: 2, minWidth: 300 }}>
          <Typography variant="h6" gutterBottom>Notifications</Typography>
          <MenuItem>No new notifications</MenuItem>
        </Box>
      </Popover>
    </AppBar>
  );
}
