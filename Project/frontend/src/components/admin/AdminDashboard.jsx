import React, { useState, useEffect, useContext } from 'react';
import {
  Typography,
  Grid,
  Box,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  Divider,
  CircularProgress,
  Alert,
  Paper,
  Container,
  Card,
  CardContent,
  Tab,
  Tabs,
  LinearProgress
} from '@mui/material';
import {
  People as PeopleIcon,
  Work as WorkIcon,
  Assignment as AssignmentIcon,
  TrendingUp as TrendingUpIcon,
  Pending as PendingIcon,
  CheckCircle as CheckCircleIcon,
  Assessment as AssessmentIcon,
  History as HistoryIcon,
  Search as SearchIcon
} from '@mui/icons-material';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalJobs: 0,
    totalApplications: 0,
    activeJobs: 0,
    pendingJobs: 0,
    blockedUsers: 0,
    pendingUsers: 0,
    recentActivity: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [recentActivity, setRecentActivity] = useState([]);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    fetchDashboardStats();
    fetchRecentActivity();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(response.data);
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentActivity = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/admin/logs?limit=5', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRecentActivity(response.data.logs || []);
    } catch (err) {
      console.error('Error fetching recent activity:', err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" sx={{ 
        background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)'
      }}>
        <CircularProgress sx={{ color: '#fff' }} />
      </Box>
    );
  }

  const dashboardStats = [
    { title: 'Total Users', value: stats.totalUsers, icon: <PeopleIcon />, color: '#dc2626', bg: '#fee2e2', trend: `${stats.blockedUsers} blocked` },
    { title: 'Total Jobs', value: stats.totalJobs, icon: <WorkIcon />, color: '#059669', bg: '#d1fae5', trend: `${stats.activeJobs} active` },
    { title: 'Applications', value: stats.totalApplications, icon: <AssignmentIcon />, color: '#7c3aed', bg: '#f3e8ff', trend: 'Total submissions' },
    { title: 'Pending Jobs', value: stats.pendingJobs, icon: <PendingIcon />, color: '#d97706', bg: '#fef3c7', trend: 'Awaiting approval' }
  ];

  const getActivityIcon = (action) => {
    if (action && action.includes('user')) return <PeopleIcon />;
    if (action && action.includes('job')) return <WorkIcon />;
    if (action && action.includes('application')) return <AssignmentIcon />;
    return <TrendingUpIcon />;
  };

  const getActivityColor = (action) => {
    if (action && (action.includes('blocked') || action.includes('deleted') || action.includes('rejected'))) return 'error';
    if (action && (action.includes('approved') || action.includes('created'))) return 'success';
    return 'info';
  };

  return (
    <Box sx={{ p: 3 }}>
      <Container maxWidth="xl">
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' }, flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1e1b4b', mb: 0.5 }}>
              Welcome back, {user?.name?.split(' ')[0] || 'Admin'}! 🛡️
            </Typography>
            <Typography variant="body1" sx={{ color: '#64748b' }}>
              Manage your platform from this dashboard.
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button 
              variant="contained" 
              startIcon={<SearchIcon />}
              onClick={() => navigate('/jobs')}
              sx={{ 
                background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
                borderRadius: 2,
                px: 3,
                boxShadow: '0 4px 15px rgba(220, 38, 38, 0.4)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #b91c1c 0%, #7f1d1d 100%)',
                  boxShadow: '0 6px 20px rgba(220, 38, 38, 0.5)'
                }
              }}
            >
              Explore Jobs
            </Button>
          </Box>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

        <Grid container spacing={3} sx={{ mb: 4 }}>
          {dashboardStats.map((stat, index) => (
            <Grid item xs={6} lg={3} key={index}>
              <Card sx={{ 
                borderRadius: 3, 
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)', 
                border: '1px solid rgba(220, 38, 38, 0.1)',
                '&:hover': { 
                  transform: 'translateY(-4px)', 
                  boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)' 
                }, 
                transition: 'all 0.3s ease',
                overflow: 'hidden',
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  background: `linear-gradient(90deg, ${stat.color}, ${stat.color}99)`
                }
              }}>
                <CardContent sx={{ p: 3 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                    <Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 500 }}>{stat.title}</Typography>
                      <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#1e1b4b', mb: 1 }}>{stat.value}</Typography>
                      <Typography variant="caption" sx={{ color: stat.color, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        {stat.trend}
                      </Typography>
                    </Box>
                    <Box sx={{ 
                      p: 1.5, 
                      borderRadius: 2, 
                      bgcolor: stat.bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Box sx={{ color: stat.color, fontSize: 28 }}>{stat.icon}</Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Paper sx={{ borderRadius: 3, mb: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <Tabs 
            value={activeTab} 
            onChange={(e, v) => setActiveTab(v)}
            sx={{ 
              borderBottom: '1px solid #e2e8f0',
              '& .MuiTab-root': { 
                fontWeight: 600,
                color: '#64748b',
                '&.Mui-selected': { color: '#dc2626' }
              },
              '& .MuiTabs-indicator': { 
                background: 'linear-gradient(90deg, #dc2626, #991b1b)',
                height: 3,
                borderRadius: '3px 3px 0 0'
              }
            }}
          >
            <Tab label="Quick Actions" />
            <Tab label="Recent Activity" />
            <Tab label="Platform Status" />
          </Tabs>
        </Paper>

        {activeTab === 0 && (
          <Grid container spacing={3}>
            {[
              { title: 'Manage Users', icon: <PeopleIcon />, path: '/admin/manage-users', color: '#dc2626', bg: '#fee2e2', desc: 'View, approve, or block user accounts' },
              { title: 'Manage Jobs', icon: <WorkIcon />, path: '/admin/manage-jobs', color: '#059669', bg: '#d1fae5', desc: 'Approve, reject, or delete job listings' },
              { title: 'Analytics', icon: <AssessmentIcon />, path: '/admin/analytics', color: '#7c3aed', bg: '#f3e8ff', desc: 'View skill demand and platform reports' },
              { title: 'Activity Logs', icon: <HistoryIcon />, path: '/admin/activity-logs', color: '#d97706', bg: '#fef3c7', desc: 'Monitor system activity in real-time' }
            ].map((action, index) => (
              <Grid item xs={12} sm={6} lg={3} key={index}>
                <Card sx={{ 
                  borderRadius: 3, 
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  cursor: 'pointer',
                  '&:hover': { 
                    transform: 'translateY(-4px)', 
                    boxShadow: '0 12px 20px rgba(0,0,0,0.1)' 
                  }, 
                  transition: 'all 0.3s ease'
                }}>
                  <CardContent sx={{ p: 3, textAlign: 'center' }}>
                    <Box sx={{ 
                      p: 2, 
                      borderRadius: '50%', 
                      bgcolor: action.bg,
                      display: 'inline-flex',
                      mb: 2
                    }}>
                      <Box sx={{ color: action.color, fontSize: 36 }}>{action.icon}</Box>
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1e1b4b', mb: 1 }}>
                      {action.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {action.desc}
                    </Typography>
                    <Button 
                      variant="contained" 
                      fullWidth
                      onClick={() => navigate(action.path)}
                      sx={{ 
                        background: `linear-gradient(135deg, ${action.color} 0%, ${action.color}99 100%)`,
                        borderRadius: 2,
                        '&:hover': {
                          background: action.color
                        }
                      }}
                    >
                      Go to {action.title}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {activeTab === 1 && (
          <Paper sx={{ borderRadius: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
            <Box sx={{ p: 3, borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#f8fafc' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1e1b4b' }}>Recent Activity</Typography>
              <Button size="small" endIcon={<TrendingUpIcon />} onClick={() => navigate('/admin/activity-logs')} sx={{ color: '#dc2626', fontWeight: 600 }}>View All</Button>
            </Box>
            {recentActivity.length > 0 ? (
              <List sx={{ p: 2 }}>
                {recentActivity.map((log, index) => (
                  <Box key={index}>
                    <ListItem sx={{ 
                      px: 2, 
                      py: 2, 
                      borderRadius: 2, 
                      mb: 1, 
                      bgcolor: '#fff',
                      border: '1px solid #f1f5f9',
                      '&:hover': { 
                        bgcolor: '#f8fafc',
                        borderColor: '#e2e8f0'
                      }
                    }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: '#fee2e2', color: '#dc2626' }}>
                          {getActivityIcon(log.action)}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText 
                        primary={<Typography fontWeight="bold" sx={{ color: '#1e1b4b' }}>{log.description}</Typography>} 
                        secondary={<Typography fontSize="0.75rem" sx={{ color: '#94a3b8', mt: 0.5 }}>{log.createdAt ? new Date(log.createdAt).toLocaleString() : 'N/A'}</Typography>} 
                      />
                      <Chip 
                        label={log.action?.replace('_', ' ')} 
                        size="small" 
                        color={getActivityColor(log.action)}
                        sx={{ fontWeight: 600 }}
                      />
                    </ListItem>
                    {index < recentActivity.length - 1 && <Divider />}
                  </Box>
                ))}
              </List>
            ) : (
              <Box display="flex" flexDirection="column" alignItems="center" py={6}>
                <Box sx={{ p: 3, borderRadius: '50%', bgcolor: '#fee2e2', mb: 2 }}>
                  <HistoryIcon sx={{ fontSize: 40, color: '#dc2626' }} />
                </Box>
                <Typography variant="h6" sx={{ mb: 1 }}>No Recent Activity</Typography>
                <Typography color="text.secondary">When activities happen on the platform, you'll see them here.</Typography>
              </Box>
            )}
          </Paper>
        )}

        {activeTab === 2 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper sx={{ borderRadius: 3, p: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1e1b4b', mb: 3 }}>System Status</Typography>
                {[
                  { label: 'System Operational', value: 'Active', color: '#059669', icon: <CheckCircleIcon /> },
                  { label: 'API Services', value: 'Running', color: '#059669', icon: <CheckCircleIcon /> },
                  { label: 'Database', value: 'Connected', color: '#059669', icon: <CheckCircleIcon /> },
                  { label: 'Email Service', value: 'Active', color: '#059669', icon: <CheckCircleIcon /> },
                ].map((item, index) => (
                  <Box key={index} sx={{ mb: 2, p: 2, borderRadius: 2, bgcolor: '#f8fafc' }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>{item.label}</Typography>
                      <Chip 
                        icon={item.icon} 
                        label={item.value} 
                        size="small" 
                        sx={{ bgcolor: item.color, color: '#fff', fontWeight: 600 }} 
                      />
                    </Box>
                  </Box>
                ))}
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper sx={{ borderRadius: 3, p: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1e1b4b', mb: 3 }}>Pending Actions</Typography>
                {[
                  { label: 'Pending Jobs', value: stats.pendingJobs, color: '#d97706', bg: '#fef3c7' },
                  { label: 'Pending Users', value: stats.pendingUsers || 0, color: '#d97706', bg: '#fef3c7' },
                  { label: 'Blocked Users', value: stats.blockedUsers, color: '#dc2626', bg: '#fee2e2' },
                  { label: 'Total Applications', value: stats.totalApplications, color: '#7c3aed', bg: '#f3e8ff' },
                ].map((item, index) => (
                  <Box key={index} sx={{ mb: 2 }}>
                    <Box display="flex" justifyContent="space-between" mb={0.5}>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>{item.label}</Typography>
                      <Typography variant="body2" fontWeight="bold" sx={{ color: item.color }}>{item.value}</Typography>
                    </Box>
                    <LinearProgress 
                      variant="determinate" 
                      value={stats.totalUsers ? Math.min((item.value / stats.totalUsers) * 100, 100) : 0} 
                      sx={{ 
                        height: 8, 
                        borderRadius: 4, 
                        bgcolor: item.bg, 
                        '& .MuiLinearProgress-bar': { bgcolor: item.color, borderRadius: 4 } 
                      }} 
                    />
                  </Box>
                ))}
              </Paper>
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default AdminDashboard;
