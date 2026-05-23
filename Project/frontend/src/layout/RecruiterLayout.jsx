import React, { useContext, useState } from 'react';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Avatar, Button, IconButton } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import BusinessIcon from '@mui/icons-material/Business';
import WorkIcon from '@mui/icons-material/Work';
import PeopleIcon from '@mui/icons-material/People';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import SettingsIcon from '@mui/icons-material/Settings';
import HelpIcon from '@mui/icons-material/Help';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';

const drawerWidth = 280;

const RecruiterLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/recruiter/dashboard' },
    { text: 'Company Profile', icon: <BusinessIcon />, path: '/recruiter/company' },
    { text: 'Manage Jobs', icon: <WorkIcon />, path: '/recruiter/manage-jobs' },
    { text: 'Post New Job', icon: <AddCircleIcon />, path: '/recruiter/post-job', highlight: true },
    { text: 'Applicants', icon: <PeopleIcon />, path: '/recruiter/applicants' },
    { text: 'Analytics', icon: <AnalyticsIcon />, path: '/recruiter/analytics' },
  ];

  const bottomMenuItems = [
    { text: 'Settings', icon: <SettingsIcon />, path: '/recruiter/settings' },
    { text: 'Help & Support', icon: <HelpIcon />, path: '/recruiter/help' },
  ];

  const SidebarContent = () => (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#1a237e' }}>
      {/* Logo Section */}
      <Box sx={{ p: 2, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar sx={{ bgcolor: 'white', color: '#1a237e', width: 40, height: 40, fontWeight: 700 }}>R</Avatar>
          <Box>
            <Typography variant="h6" sx={{ color: 'white', fontWeight: 700, fontSize: '1.1rem' }}>Recruiter Hub</Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>Hiring Made Easy</Typography>
          </Box>
        </Box>
      </Box>

      {/* User Info Section */}
      <Box sx={{ p: 2, borderBottom: '1px solid rgba(255,255,255,0.1)', bgcolor: 'rgba(0,0,0,0.1)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ bgcolor: '#3b82f6', width: 44, height: 44 }}>{user?.name?.charAt(0) || 'R'}</Avatar>
          <Box>
            <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 600 }}>{user?.name || 'Recruiter'}</Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>{user?.email || 'recruiter@email.com'}</Typography>
          </Box>
        </Box>
      </Box>

      {/* Main Menu */}
      <List sx={{ flex: 1, px: 2, py: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton 
              onClick={() => navigate(item.path)} 
              selected={location.pathname === item.path}
              sx={{ 
                borderRadius: 2, 
                color: 'rgba(255,255,255,0.7)',
                bgcolor: item.highlight ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : location.pathname === item.path ? 'rgba(255,255,255,0.15)' : 'transparent',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.1)', color: 'white' },
                ...(item.highlight && { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' })
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: '0.9rem' }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Bottom Menu */}
      <List sx={{ px: 2 }}>
        {bottomMenuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton 
              onClick={() => navigate(item.path)} 
              selected={location.pathname === item.path}
              sx={{ borderRadius: 2, color: 'rgba(255,255,255,0.7)', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)', color: 'white' } }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: '0.9rem' }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Logout Button */}
      <Box sx={{ p: 2, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{ borderColor: 'rgba(255,255,255,0.3)', color: 'rgba(255,255,255,0.7)', '&:hover': { borderColor: '#ef4444', color: '#ef4444', bgcolor: 'rgba(239,68,68,0.1)' } }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Desktop Sidebar */}
      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 }, display: { xs: 'none', md: 'block' } }}>
        <Drawer
          variant="permanent"
          sx={{
            '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box', borderRight: 'none', bgcolor: '#1a237e' },
          }}
        >
          <SidebarContent />
        </Drawer>
      </Box>

      {/* Mobile Menu Button */}
      <IconButton 
        onClick={() => setMobileOpen(true)} 
        sx={{ position: 'fixed', top: 16, left: 16, zIndex: 1300, bgcolor: '#1a237e', color: 'white', display: { md: 'none' } }}
      >
        <MenuIcon />
      </IconButton>

      {/* Mobile Drawer */}
      <Drawer 
        variant="temporary" 
        open={mobileOpen} 
        onClose={() => setMobileOpen(false)} 
        ModalProps={{ keepMounted: true }} 
        sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': { width: drawerWidth, bgcolor: '#1a237e' } }}
      >
        <SidebarContent />
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, width: { md: `calc(100% - ${drawerWidth}px)` }, minHeight: '100vh', bgcolor: '#f8fafc', mt: { xs: 8, md: 0 } }}>
        <Outlet />
      </Box>
    </Box>
  );
};

export default RecruiterLayout;
