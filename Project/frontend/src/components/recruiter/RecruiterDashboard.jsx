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
  LinearProgress,
  Paper,
  Container,
  Card,
  CardContent
} from '@mui/material';
import {
  Business,
  People,
  Work,
  CheckCircle,
  Cancel,
  Schedule,
  ArrowForward,
  Add,
  Assessment,
  PersonAdd,
  Search as SearchIcon,
  Star,
} from '@mui/icons-material';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// Configure axios base URL
axios.defaults.baseURL = 'http://localhost:5000';

const RecruiterDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/recruiter/analytics', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAnalytics(response.data);
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" sx={{ bgcolor: '#f8fafc' }}>
        <CircularProgress sx={{ color: '#3b82f6' }} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error" sx={{ borderRadius: 2 }}>{error}</Alert>
      </Container>
    );
  }

  const hasData = analytics?.overview?.totalJobs > 0;

  const stats = [
    { title: 'Active Jobs', value: analytics?.overview?.totalJobs || 0, icon: <Work />, color: '#3b82f6', bg: '#dbeafe', trend: '+2' },
    { title: 'Total Applicants', value: analytics?.overview?.totalApplications || 0, icon: <People />, color: '#8b5cf6', bg: '#ede9fe', trend: '+12' },
    { title: 'Shortlisted', value: analytics?.overview?.shortlisted || 0, icon: <CheckCircle />, color: '#10b981', bg: '#d1fae5', trend: '+5' },
    { title: 'Interviewing', value: analytics?.overview?.interviewing || 0, icon: <Schedule />, color: '#f59e0b', bg: '#fef3c7', trend: '+3' }
  ];

  return (
    <Container maxWidth="xl">
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#0f172a', mb: 0.5 }}>
              Welcome, {user?.name?.split(' ')[0] || 'Recruiter'}
            </Typography>
            <Typography variant="body1" sx={{ color: '#64748b' }}>
              Here's what's happening with your job postings today
            </Typography>
          </Box>
          <Button 
            variant="contained" 
            startIcon={<Add />}
            onClick={() => navigate('/recruiter/post-job')}
            sx={{ 
              bgcolor: '#3b82f6',
              '&:hover': { bgcolor: '#2563eb' },
              boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)'
            }}
          >
            Post New Job
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={index}>
            <Card sx={{ 
              borderRadius: 3, 
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              border: '1px solid #e2e8f0',
              transition: 'all 0.2s',
              '&:hover': { 
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)' 
              }
            }}>
              <CardContent sx={{ p: 2.5 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>{stat.title}</Typography>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#0f172a' }}>{stat.value}</Typography>
                    <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 600 }}>+{stat.trend} this week</Typography>
                  </Box>
                  <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: stat.bg }}>
                    <Box sx={{ color: stat.color }}>{stat.icon}</Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Main Content Grid */}
      <Grid container spacing={3}>
        {/* Recent Applications */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Paper sx={{ borderRadius: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
            <Box sx={{ p: 2.5, borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#0f172a' }}>Recent Applications</Typography>
              {hasData && (
                <Button size="small" endIcon={<ArrowForward />} onClick={() => navigate('/recruiter/applicants')} sx={{ color: '#3b82f6' }}>
                  View All
                </Button>
              )}
            </Box>
            {analytics?.recentApplications?.length > 0 ? (
              <List sx={{ p: 2 }}>
                {analytics.recentApplications.slice(0, 5).map((app, index) => (
                  <Box key={app._id}>
                    <ListItem sx={{ px: 2, py: 1.5, borderRadius: 2, mb: 1, bgcolor: '#f8fafc', '&:hover': { bgcolor: '#f1f5f9' } }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: '#3b82f6', width: 44, height: 44 }}>{app.applicantName?.charAt(0) || 'A'}</Avatar>
                      </ListItemAvatar>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography fontWeight="600" sx={{ color: '#0f172a', mb: 0.25 }}>{app.applicantName}</Typography>
                        <Typography color="text.secondary" fontSize="0.85rem">{app.jobTitle}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5 }}>
                        {/* Match Score */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, minWidth: 140 }}>
                          <LinearProgress
                            variant="determinate"
                            value={app.matchScore?.percentage || 0}
                            sx={{ 
                              flexGrow: 1, 
                              height: 6, 
                              borderRadius: 3, 
                              bgcolor: '#e2e8f0',
                              '& .MuiLinearProgress-bar': { 
                                bgcolor: (app.matchScore?.percentage || 0) >= 80 ? '#10b981' : (app.matchScore?.percentage || 0) >= 60 ? '#f59e0b' : '#ef4444',
                                borderRadius: 3 
                              }
                            }}
                          />
                          <Chip 
                            label={`${app.matchScore?.percentage || 0}%`} 
                            size="small" 
                            sx={{ 
                              fontWeight: 600,
                              minWidth: 42,
                              height: 24,
                              '& .MuiChip-label': { fontSize: '0.75rem' }
                            }} 
                          />
                        </Box>
                        {/* Status */}
                        <Chip 
                          label={app.status} 
                          size="small" 
                          sx={{ 
                            fontWeight: 500,
                            bgcolor: app.status === 'shortlisted' ? '#d1fae5' : app.status === 'rejected' ? '#fee2e2' : '#fef3c7',
                            color: app.status === 'shortlisted' ? '#059669' : app.status === 'rejected' ? '#dc2626' : '#d97706'
                          }} 
                        />
                      </Box>
                    </ListItem>
                    {index < Math.min(analytics.recentApplications.length, 5) - 1 && <Divider />}
                  </Box>
                ))}
              </List>
            ) : (
              <Box display="flex" flexDirection="column" alignItems="center" py={6}>
                <Box sx={{ p: 2, borderRadius: '50%', bgcolor: '#dbeafe', mb: 2 }}>
                  <PersonAdd sx={{ fontSize: 40, color: '#3b82f6' }} />
                </Box>
                <Typography variant="h6" sx={{ mb: 1, color: '#0f172a' }}>No Applications Yet</Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>When candidates apply, you'll see them here</Typography>
                <Button variant="contained" startIcon={<Add />} onClick={() => navigate('/recruiter/post-job')} sx={{ bgcolor: '#3b82f6' }}>
                  Post a Job
                </Button>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Quick Actions */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Paper sx={{ borderRadius: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden', mb: 3 }}>
            <Box sx={{ p: 2.5, borderBottom: '1px solid #e2e8f0' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#0f172a' }}>Quick Actions</Typography>
            </Box>
            <Box sx={{ p: 2 }}>
              <Grid container spacing={2}>
                {[
                  { title: 'Post Job', icon: <Add />, path: '/recruiter/post-job', color: '#3b82f6' },
                  { title: 'Applicants', icon: <People />, path: '/recruiter/applicants', color: '#8b5cf6' },
                  { title: 'Company', icon: <Business />, path: '/recruiter/company', color: '#10b981' },
                  { title: 'Analytics', icon: <Assessment />, path: '/recruiter/analytics', color: '#f59e0b' }
                ].map((action, index) => (
                  <Grid size={{ xs: 6 }} key={index}>
                    <Button 
                      fullWidth 
                      variant="outlined" 
                      onClick={() => navigate(action.path)} 
                      sx={{ 
                        borderRadius: 2, 
                        py: 2, 
                        borderColor: '#e2e8f0', 
                        color: action.color,
                        '&:hover': { borderColor: action.color, bgcolor: `${action.color}10` }
                      }}
                    >
                      <Box sx={{ mr: 1 }}>{action.icon}</Box>
                      <Typography variant="body2">{action.title}</Typography>
                    </Button>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Paper>

          {/* Getting Started */}
          {!hasData && (
            <Paper sx={{ borderRadius: 3, bgcolor: '#eff6ff', border: '1px solid #bfdbfe', p: 3 }}>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <Star sx={{ color: '#f59e0b' }} />
                <Typography variant="h6" fontWeight="bold" sx={{ color: '#1e40af' }}>Getting Started</Typography>
              </Box>
              <List dense>
                {[{ n: 1, t: 'Complete company profile' }, { n: 2, t: 'Post your first job' }, { n: 3, t: 'Review applications' }, { n: 4, t: 'Shortlist candidates' }].map((i, idx) => (
                  <ListItem key={idx} sx={{ px: 0 }}>
                    <Box sx={{ minWidth: 24, height: 24, borderRadius: '50%', bgcolor: '#3b82f6', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 1.5, fontSize: '0.75rem', fontWeight: 'bold' }}>{i.n}</Box>
                    <Typography variant="body2" sx={{ color: '#1e40af' }}>{i.t}</Typography>
                  </ListItem>
                ))}
              </List>
            </Paper>
          )}
        </Grid>
      </Grid>

      {/* Job Performance */}
      <Paper sx={{ borderRadius: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', mt: 3, overflow: 'hidden' }}>
        <Box sx={{ p: 2.5, borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" fontWeight="bold" sx={{ color: '#0f172a' }}>Job Performance</Typography>
          {hasData && (
            <Button size="small" endIcon={<ArrowForward />} onClick={() => navigate('/recruiter/manage-jobs')} sx={{ color: '#3b82f6' }}>
              Manage Jobs
            </Button>
          )}
        </Box>
        {analytics?.jobPerformance?.length > 0 ? (
          <Grid container spacing={2} sx={{ p: 2.5 }}>
            {analytics.jobPerformance.slice(0, 4).map((job) => (
              <Grid item xs={12} sm={6} md={3} key={job.jobId}>
                <Paper variant="outlined" sx={{ borderRadius: 2, borderColor: '#e2e8f0', p: 2 }}>
                  <Typography fontWeight="bold" sx={{ mb: 1.5, color: '#0f172a', fontSize: '0.9rem' }}>{job.title}</Typography>
                  <Box mb={1.5}>
                    <Box display="flex" justifyContent="space-between" mb={0.5}>
                      <Typography variant="caption" color="text.secondary">Applicants</Typography>
                      <Typography variant="caption" fontWeight="bold" sx={{ color: '#3b82f6' }}>{job.totalApplicants}</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={Math.min((job.totalApplicants / 50) * 100, 100)} sx={{ height: 6, borderRadius: 3, bgcolor: '#e2e8f0', '& .MuiLinearProgress-bar': { bgcolor: '#3b82f6', borderRadius: 3 } }} />
                  </Box>
                  <Box display="flex" sx={{ gap: 0.5, flexWrap: 'wrap' }}>
                    <Chip icon={<CheckCircle sx={{ fontSize: 10 }} />} label={job.shortlisted} size="small" color="success" variant="outlined" sx={{ height: 22 }} />
                    <Chip icon={<Schedule sx={{ fontSize: 10 }} />} label={job.pending} size="small" color="warning" variant="outlined" sx={{ height: 22 }} />
                    <Chip icon={<Cancel sx={{ fontSize: 10 }} />} label={job.rejected} size="small" color="error" variant="outlined" sx={{ height: 22 }} />
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box display="flex" flexDirection="column" alignItems="center" py={6}>
            <Box sx={{ p: 2, borderRadius: '50%', bgcolor: '#dbeafe', mb: 2 }}>
              <Work sx={{ fontSize: 40, color: '#3b82f6' }} />
            </Box>
            <Typography variant="h6" sx={{ mb: 1, color: '#0f172a' }}>No Jobs Posted Yet</Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>Start building your team by posting your first job</Typography>
            <Button variant="contained" startIcon={<Add />} onClick={() => navigate('/recruiter/post-job')} sx={{ bgcolor: '#3b82f6' }}>
              Post Your First Job
            </Button>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default RecruiterDashboard;
