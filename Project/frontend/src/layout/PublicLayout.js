import React, { useState, useContext } from 'react';

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme,
  Grid,
  Avatar
} from '@mui/material';

import {
  Menu as MenuIcon,
  Work,
  Logout,
  Dashboard as DashboardIcon
} from '@mui/icons-material';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PublicLayout = ({ children }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [userMenuAnchor, setUserMenuAnchor] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();
  const navigate = useNavigate();
  
  const { user, logout, isAuthenticated } = useContext(AuthContext);

  const handleMenu = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  
  const handleUserMenuOpen = (event) => setUserMenuAnchor(event.currentTarget);
  const handleUserMenuClose = () => setUserMenuAnchor(null);
  
  const handleLogout = () => {
    logout();
    handleUserMenuClose();
    navigate('/');
  };
  
  const getDashboardPath = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'recruiter': return '/recruiter/dashboard';
      case 'admin': return '/admin/dashboard';
      case 'jobseeker': return '/jobseeker/dashboard';
      default: return '/';
    }
  };
  
  const getDashboardLabel = () => {
    if (!user) return 'Dashboard';
    switch (user.role) {
      case 'recruiter': return 'Recruiter Dashboard';
      case 'admin': return 'Admin Dashboard';
      case 'jobseeker': return 'My Dashboard';
      default: return 'Dashboard';
    }
  };

  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'Jobs', path: '/jobs' },
    { label: 'Companies', path: '/companies' },
    { label: 'About', path: '/about' },
    { label: 'Contact Us', path: '/contact' }
  ];

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#f5f7fb' }}>
      <AppBar position="sticky" sx={{ bgcolor: 'white', color: '#1a1a2e', boxShadow: 1 }}>
        <Container maxWidth="lg">
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => navigate('/')}>
              <Work sx={{ mr: 1, fontSize: 28, color: '#2563eb' }} />
              <Typography variant="h6" sx={{ fontWeight: 'bold', background: 'linear-gradient(135deg, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                JobMatch
              </Typography>
            </Box>

            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {menuItems.map((item) => (
                  <Button 
                    key={item.label} 
                    component={RouterLink} 
                    to={item.path} 
                    sx={{ color: '#1a1a2e', fontWeight: location.pathname === item.path ? 600 : 500 }}
                  >
                    {item.label}
                  </Button>
                ))}
                
                {isAuthenticated && user ? (
                  <>
                    <Button 
                      variant="contained" 
                      startIcon={<DashboardIcon />}
                      component={RouterLink}
                      to={getDashboardPath()}
                      sx={{ bgcolor: '#2563eb', color: 'white', '&:hover': { bgcolor: '#1d4ed8' } }}
                    >
                      {getDashboardLabel()}
                    </Button>
                    <IconButton onClick={handleUserMenuOpen}>
                      <Avatar sx={{ bgcolor: '#2563eb', width: 32, height: 32 }}>
                        {user.name?.charAt(0) || 'U'}
                      </Avatar>
                    </IconButton>
                    <Menu 
                      anchorEl={userMenuAnchor} 
                      open={Boolean(userMenuAnchor)} 
                      onClose={handleUserMenuClose}
                    >
                      <MenuItem disabled>
                        <Typography variant="body2">{user.name}</Typography>
                      </MenuItem>
                      <MenuItem onClick={handleLogout}>
                        <Logout sx={{ mr: 1 }} /> Logout
                      </MenuItem>
                    </Menu>
                  </>
                ) : (
                  <>
                    <Button variant="outlined" component={RouterLink} to="/login" sx={{ borderColor: '#2563eb', color: '#2563eb' }}>Login</Button>
                    <Button variant="contained" component={RouterLink} to="/register" sx={{ bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}>Sign Up</Button>
                  </>
                )}
              </Box>
            )}

            {isMobile && (
              <>
                <IconButton onClick={handleMenu}><MenuIcon /></IconButton>
                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                  {menuItems.map((item) => (
                    <MenuItem 
                      key={item.label} 
                      component={RouterLink} 
                      to={item.path} 
                      onClick={handleClose}
                      selected={location.pathname === item.path}
                    >
                      {item.label}
                    </MenuItem>
                  ))}
                  {isAuthenticated && user ? (
                    <>
                      <MenuItem component={RouterLink} to={getDashboardPath()} onClick={handleClose}>
                        <DashboardIcon sx={{ mr: 1 }} /> {getDashboardLabel()}
                      </MenuItem>
                      <MenuItem onClick={() => { handleLogout(); handleClose(); }}>
                        <Logout sx={{ mr: 1 }} /> Logout
                      </MenuItem>
                    </>
                  ) : (
                    <>
                      <MenuItem component={RouterLink} to="/login" onClick={handleClose}>Login</MenuItem>
                      <MenuItem component={RouterLink} to="/register" onClick={handleClose}>Sign Up</MenuItem>
                    </>
                  )}
                </Menu>
              </>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      <Box sx={{ flex: 1 }}>{children}</Box>

      <Box sx={{ bgcolor: '#1a1a2e', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                <Work sx={{ mr: 1 }} />
                <Typography variant="h6" fontWeight="bold">JobMatch</Typography>
              </Box>
              <Typography sx={{ opacity: 0.8, textAlign: 'center' }}>
                Connecting talent with opportunity. Find your dream job or hire the best candidates.
              </Typography>
            </Grid>

            <Grid item xs={12} md={4}>
              <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ textAlign: 'center' }}>Quick Links</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {menuItems.map((item) => (
                  <Button 
                    key={item.label} 
                    component={RouterLink} 
                    to={item.path} 
                    sx={{ color: 'white', opacity: 0.8, '&:hover': { opacity: 1 } }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ textAlign: 'center' }}>Contact</Typography>
              <Box sx={{ textAlign: 'center' }}>
                <Typography sx={{ opacity: 0.8 }}>support@jobmatch.com</Typography>
                <Typography sx={{ opacity: 0.8 }}>+1 555 123 4567</Typography>
                <Typography sx={{ opacity: 0.8 }}>Career City, World</Typography>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ borderTop: 1, borderColor: 'grey.700', mt: 4, pt: 2, textAlign: 'center' }}>
            <Typography sx={{ opacity: 0.6 }}>©2026 JobMatch</Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default PublicLayout;

