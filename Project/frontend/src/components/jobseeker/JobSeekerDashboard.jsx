import React, { useState, useEffect, useContext } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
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
} from '@mui/material';
import {
  Work as WorkIcon,
  Favorite as FavoriteIcon,
  Assignment as AssignmentIcon,
  TrendingUp as TrendingUpIcon,
  Search as SearchIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

// Configure axios base URL
axios.defaults.baseURL = 'http://localhost:5000';

const JobSeekerDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalApplications: 0,
    wishlistCount: 0,
    recommendedJobs: 0
  });
  const [recentApplications, setRecentApplications] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      if (!token) {
        setError('No authentication token found. Please login again.');
        setLoading(false);
        return;
      }

      // Set authorization header
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      // Fetch dashboard stats
      const statsRes = await axios.get('/api/dashboard/stats', config);
      console.log('Stats response:', statsRes.data);

      // Fetch recent applications
      const appsRes = await axios.get('/api/dashboard/my-applications', config);
      console.log('Applications response:', appsRes.data);

      // Fetch job recommendations
      const recRes = await axios.get('/api/dashboard/recommendations', config);
      console.log('Recommendations response:', recRes.data);

      setStats({
        totalApplications: appsRes.data?.length || 0,
        wishlistCount: statsRes.data?.wishlistCount || 0,
        recommendedJobs: recRes.data?.length || 0
      });

      setRecentApplications(appsRes.data?.slice(0, 5) || []);
      setRecommendedJobs(recRes.data?.slice(0, 5) || []);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      console.error('Error response:', err.response?.data);
      setError(err.response?.data?.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted': return 'success';
      case 'rejected': return 'error';
      case 'shortlisted': return 'warning';
      case 'pending': return 'info';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" sx={{ bgcolor: '#f1f5f9' }}>
        <CircularProgress sx={{ color: '#3b82f6' }} />
      </Box>
    );
  }

  const dashboardStats = [
    { title: 'Applications', value: stats.totalApplications, icon: <AssignmentIcon />, color: '#3b82f6', bg: '#dbeafe' },
    { title: 'Saved Jobs', value: stats.wishlistCount, icon: <FavoriteIcon />, color: '#ef4444', bg: '#fee2e2' },
    { title: 'Recommended', value: stats.recommendedJobs, icon: <WorkIcon />, color: '#10b981', bg: '#d1fae5' },
    { title: 'Profile Skills', value: user?.skills?.length || 0, icon: <TrendingUpIcon />, color: '#f59e0b', bg: '#fef3c7' }
  ];

  return (
    <Container maxWidth="xl">
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1e293b', mb: 3 }}>
        Welcome back, {user?.name}!
      </Typography>
      
      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {dashboardStats.map((stat, index) => (
          <Grid item xs={6} lg={3} key={index}>
            <Card sx={{ borderRadius: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }, transition: 'all 0.2s' }}>
              <CardContent sx={{ p: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                  <Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{stat.title}</Typography>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1e293b' }}>{stat.value}</Typography>
                  </Box>
                  <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: stat.bg }}><Box sx={{ color: stat.color }}>{stat.icon}</Box></Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Recent Applications & Recommended Jobs */}
      <Grid container spacing={3}>
        {/* Recent Applications */}
        <Grid item xs={12} lg={6}>
          <Paper sx={{ borderRadius: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
            <Box sx={{ p: 3, borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1e293b' }}>Recent Applications</Typography>
              {recentApplications.length > 0 && <Button size="small" endIcon={<SearchIcon />} onClick={() => navigate('/jobseeker/applications')} sx={{ color: '#3b82f6' }}>View All</Button>}
            </Box>
            {recentApplications.length > 0 ? (
              <List sx={{ p: 2 }}>
                {recentApplications.map((app, index) => (
                  <Box key={app._id}>
                    <ListItem sx={{ px: 2, py: 1.5, borderRadius: 2, mb: 1, bgcolor: '#f8fafc', '&:hover': { bgcolor: '#f1f5f9' } }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: '#3b82f6', width: 44, height: 44 }}>{app.job?.title?.charAt(0) || 'A'}</Avatar>
                      </ListItemAvatar>
                      <ListItemText 
                        primary={<Typography fontWeight="bold" sx={{ color: '#1e293b' }}>{app.job?.title || 'Unknown Job'}</Typography>} 
                        secondary={<Typography color="text.secondary" fontSize="0.85rem">{app.job?.company || 'Unknown Company'}</Typography>} 
                      />
                      <Chip label={app.status} size="small" color={getStatusColor(app.status)} sx={{ fontWeight: 500 }} />
                    </ListItem>
                    {index < Math.min(recentApplications.length, 5) - 1 && <Divider />}
                  </Box>
                ))}
              </List>
            ) : (
              <Box display="flex" flexDirection="column" alignItems="center" py={6}>
                <Box sx={{ p: 2, borderRadius: '50%', bgcolor: '#dbeafe', mb: 2 }}><AssignmentIcon sx={{ fontSize: 40, color: '#3b82f6' }} /></Box>
                <Typography variant="h6" sx={{ mb: 1 }}>No Applications Yet</Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>Start applying for jobs to see your applications here</Typography>
              <Button variant="contained" startIcon={<SearchIcon />} onClick={() => navigate('/jobs')} sx={{ bgcolor: '#3b82f6', '&:hover': { bgcolor: '#2563eb' } }}>Find Jobs</Button>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Recommended Jobs */}
        <Grid item xs={12} lg={6}>
          <Paper sx={{ borderRadius: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
            <Box sx={{ p: 3, borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1e293b' }}>Recommended Jobs</Typography>
              {recommendedJobs.length > 0 && <Button size="small" endIcon={<SearchIcon />} onClick={() => navigate('/jobs')} sx={{ color: '#3b82f6' }}>Browse All</Button>}
            </Box>
            {recommendedJobs.length > 0 ? (
              <List sx={{ p: 2 }}>
                {recommendedJobs.map((job, index) => (
                  <Box key={job._id}>
                    <ListItem sx={{ px: 2, py: 1.5, borderRadius: 2, mb: 1, bgcolor: '#f8fafc', '&:hover': { bgcolor: '#f1f5f9' } }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: '#10b981', width: 44, height: 44 }}>{job.title?.charAt(0) || 'J'}</Avatar>
                      </ListItemAvatar>
                      <ListItemText 
                        primary={<Typography fontWeight="bold" sx={{ color: '#1e293b' }}>{job.title}</Typography>} 
                        secondary={<Typography color="text.secondary" fontSize="0.85rem">{job.company} • {job.location}</Typography>} 
                      />
                      <Chip label={`${job.matchPercentage || 0}% Match`} size="small" color="primary" sx={{ fontWeight: 500 }} />
                    </ListItem>
                    {index < Math.min(recommendedJobs.length, 5) - 1 && <Divider />}
                  </Box>
                ))}
              </List>
            ) : (
              <Box display="flex" flexDirection="column" alignItems="center" py={6}>
                <Box sx={{ p: 2, borderRadius: '50%', bgcolor: '#d1fae5', mb: 2 }}><WorkIcon sx={{ fontSize: 40, color: '#10b981' }} /></Box>
                <Typography variant="h6" sx={{ mb: 1 }}>No Recommendations Yet</Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>Complete your profile to get personalized job matches!</Typography>
                <Button variant="contained" startIcon={<PersonIcon />} onClick={() => navigate('/jobseeker/profile')} sx={{ bgcolor: '#10b981', '&:hover': { bgcolor: '#059669' } }}>Update Profile</Button>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Paper sx={{ borderRadius: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', mt: 3, overflow: 'hidden' }}>
        <Box sx={{ p: 3, borderBottom: '1px solid #e2e8f0' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1e293b' }}>Quick Actions</Typography>
        </Box>
        <Box sx={{ p: 3 }}>
          <Grid container spacing={2}>
            {[
{ title: 'Find Jobs', icon: <WorkIcon />, path: '/jobs', color: '#3b82f6' },
              { title: 'Wishlist', icon: <FavoriteIcon />, path: '/jobseeker/wishlist', color: '#ef4444' },
              { title: 'Applications', icon: <AssignmentIcon />, path: '/jobseeker/applications', color: '#8b5cf6' },
              { title: 'Profile', icon: <PersonIcon />, path: '/jobseeker/profile', color: '#10b981' }
            ].map((action, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Button fullWidth variant="outlined" onClick={() => navigate(action.path)} sx={{ borderRadius: 2, py: 2, borderColor: '#e2e8f0', color: '#64748b', '&:hover': { borderColor: action.color, color: action.color, bgcolor: `${action.color}10` } }}>
                  <Box sx={{ color: action.color, mr: 1 }}>{action.icon}</Box>
                  <Typography variant="body2" fontWeight="500">{action.title}</Typography>
                </Button>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Paper>
    </Container>
  );
};

export default JobSeekerDashboard;

