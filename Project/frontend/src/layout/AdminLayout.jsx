import React, { useContext, useState } from 'react';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Avatar, Button, IconButton } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import AssessmentIcon from '@mui/icons-material/Assessment';
import HistoryIcon from '@mui/icons-material/History';
import SettingsIcon from '@mui/icons-material/Settings';
import SearchIcon from '@mui/icons-material/Search';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';

const drawerWidth = 280;

const AdminLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/admin' },
    { text: 'Manage Users', icon: <PeopleIcon />, path: '/admin/manage-users' },
    { text: 'Manage Jobs', icon: <WorkIcon />, path: '/admin/manage-jobs' },
    { text: 'Analytics', icon: <AssessmentIcon />, path: '/admin/analytics' },
    { text: 'Activity Logs', icon: <HistoryIcon />, path: '/admin/activity-logs' },
  ];

  const bottomMenuItems = [
    { text: 'Settings', icon: <SettingsIcon />, path: '/admin/settings' },
  ];

  const SidebarContent = () => (
    <Box sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column', 
      bgcolor: '#1e1b4b',
      backgroundImage: 'linear-gradient(180deg, #1e1b4b 0%, #7f1d1d 100%)'
    }}>
      {/* Logo Section */}
      <Box sx={{ p: 3, borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' }}>
        <Typography variant="h5" sx={{ color: '#fff', fontWeight: 'bold', mb: 0.5, letterSpacing: 1 }}>
          JobPortal
        </Typography>
        <Typography variant="caption" sx={{ color: '#fca5a5', textTransform: 'uppercase', letterSpacing: 2, fontSize: '0.65rem' }}>
          Admin Panel
        </Typography>
      </Box>

      {/* User Info Section */}
      <Box sx={{ p: 3, borderBottom: '1px solid rgba(255,255,255,0.1)', bgcolor: 'rgba(255,255,255,0.05)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ 
            bgcolor: '#dc2626', 
            width: 52, 
            height: 52, 
            fontSize: '1.3rem',
            border: '2px solid rgba(255,255,255,0.3)'
          }}>
            {user?.name?.charAt(0) || 'A'}
          </Avatar>
          <Box>
            <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 'bold' }}>
              {user?.name || 'Admin'}
            </Typography>
            <Typography variant="caption" sx={{ color: '#fca5a5' }}>
              {user?.email || 'admin@email.com'}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Main Menu */}
      <List sx={{ flex: 1, px: 2, py: 3 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
            <ListItemButton 
              onClick={() => {
                navigate(item.path);
                setMobileOpen(false);
              }} 
              selected={location.pathname === item.path || (item.path === '/admin' && location.pathname === '/admin')}
              sx={{ 
                borderRadius: 2, 
                color: '#fca5a5',
                '&.Mui-selected': {
                  bgcolor: 'rgba(220, 38, 38, 0.2)',
                  color: '#fff',
                  '&:hover': {
                    bgcolor: 'rgba(220, 38, 38, 0.3)',
                  }
                },
                '&:hover': { 
                  bgcolor: 'rgba(220, 38, 38, 0.2)', 
                  color: '#fff',
                  transform: 'translateX(4px)'
                },
                transition: 'all 0.2s ease'
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 44 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text} 
                primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }} 
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Explore Jobs Button */}
      <Box sx={{ px: 2, mb: 2 }}>
        <Button 
          fullWidth 
          variant="outlined"
          startIcon={<SearchIcon />}
          onClick={() => {
            navigate('/jobs');
            setMobileOpen(false);
          }}
          sx={{ 
            borderColor: 'rgba(255,255,255,0.2)', 
            color: '#fca5a5',
            '&:hover': { 
              borderColor: '#ef4444', 
              color: '#ef4444', 
              bgcolor: 'rgba(239,68,68,0.1)' 
            },
            borderRadius: 2,
            py: 1.5
          }}
        >
          Explore Jobs
        </Button>
      </Box>

      {/* Bottom Menu */}
      <List sx={{ px: 2 }}>
        {bottomMenuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
            <ListItemButton 
              onClick={() => {
                navigate(item.path);
                setMobileOpen(false);
              }} 
              selected={location.pathname === item.path}
              sx={{ 
                borderRadius: 2, 
                color: '#fca5a5',
                '&:hover': { 
                  bgcolor: 'rgba(220, 38, 38, 0.2)', 
                  color: '#fff' 
                }
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 44 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text} 
                primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }} 
              />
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
          sx={{ 
            borderColor: 'rgba(255,255,255,0.2)', 
            color: '#fca5a5', 
            '&:hover': { 
              borderColor: '#ef4444', 
              color: '#ef4444', 
              bgcolor: 'rgba(239,68,68,0.1)' 
            },
            borderRadius: 2,
            py: 1.5
          }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #fef2f2 0%, #fecaca 100%)' }}>
      {/* Desktop Sidebar */}
      <Box 
        component="nav" 
        sx={{ 
          width: { md: drawerWidth }, 
          flexShrink: { md: 0 }, 
          display: { xs: 'none', md: 'block' } 
        }}
      >
        <Drawer
          variant="permanent"
          sx={{
            '& .MuiDrawer-paper': { 
              width: drawerWidth, 
              border: 'none', 
              boxShadow: '4px 0 20px rgba(0,0,0,0.1)' 
            },
          }}
        >
          <SidebarContent />
        </Drawer>
      </Box>

      {/* Mobile Menu Button */}
      <IconButton 
        onClick={() => setMobileOpen(true)} 
        sx={{ 
          position: 'fixed', 
          top: 16, 
          left: 16, 
          zIndex: 1200, 
          bgcolor: '#dc2626', 
          color: '#fff', 
          display: { md: 'none' },
          boxShadow: '0 4px 15px rgba(220, 38, 38, 0.4)'
        }}
      >
        <MenuIcon />
      </IconButton>

      {/* Mobile Drawer */}
      <Drawer 
        variant="temporary" 
        open={mobileOpen} 
        onClose={() => setMobileOpen(false)} 
        ModalProps={{ keepMounted: true }} 
        sx={{ 
          display: { xs: 'block', md: 'none' }, 
          '& .MuiDrawer-paper': { width: drawerWidth } 
        }}
      >
        <SidebarContent />
      </Drawer>

      {/* Main Content */}
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          width: { md: `calc(100% - ${drawerWidth}px)` }, 
          minHeight: '100vh',
          mt: { xs: 8, md: 0 }
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default AdminLayout;
