import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Button,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Alert,
  Tooltip,
  Paper,
  Avatar
} from '@mui/material';
import {
  Work,
  Edit,
  Delete,
  People,
  TrendingUp,
  Add,
  Visibility,
  LocationOn,
  AttachMoney,
  ArrowBack,
  Home as HomeIcon,
  Search as SearchIcon,
  Description,
  CalendarToday
} from '@mui/icons-material';
import axios from 'axios';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

const RecruiterManageJobs = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editFormData, setEditFormData] = useState({
    title: '',
    description: '',
    skillsRequired: '',
    experience: '',
    salary: '',
    location: ''
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/recruiter/jobs', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobs(response.data);
    } catch (err) {
      setError('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/recruiter/jobs/${selectedJob._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setJobs(jobs.filter(job => job._id !== selectedJob._id));
      setDeleteDialogOpen(false);
      setSelectedJob(null);
    } catch (err) {
      setError('Failed to delete job');
    }
  };

  const handleEdit = (job) => {
    setSelectedJob(job);
    setEditFormData({
      title: job.title,
      description: job.description,
      skillsRequired: job.skillsRequired.join(', '),
      experience: job.experience,
      salary: job.salary,
      location: job.location
    });
    setEditDialogOpen(true);
  };

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem('token');
      const updateData = {
        ...editFormData,
        skillsRequired: editFormData.skillsRequired.split(',').map(s => s.trim()).filter(s => s)
      };
      
      const response = await axios.put(
        `http://localhost:5000/api/recruiter/jobs/${selectedJob._id}`,
        updateData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setJobs(jobs.map(job => 
        job._id === selectedJob._id ? response.data : job
      ));
      
      setEditDialogOpen(false);
      setSelectedJob(null);
    } catch (err) {
      setError('Failed to update job');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'success';
      case 'pending': return 'warning';
      case 'rejected': return 'error';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      py: 4
    }}>
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
          <Button
            variant="outlined"
            startIcon={<HomeIcon />}
            component={RouterLink}
            to="/"
            size="small"
            sx={{ 
              borderRadius: 2,
              borderColor: '#cbd5e1',
              color: '#475569',
              '&:hover': { borderColor: '#6366f1', color: '#6366f1', bgcolor: '#eef2ff' }
            }}
          >
            Back to Home
          </Button>
          <Button
            variant="contained"
            startIcon={<SearchIcon />}
            component={RouterLink}
            to="/jobs"
            size="small"
            sx={{ 
              borderRadius: 2,
              bgcolor: '#6366f1',
              '&:hover': { bgcolor: '#4f46e5' }
            }}
          >
            Explore More Jobs
          </Button>
        </Box>

        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1e293b', mb: 0.5 }}>
              Manage Jobs
            </Typography>
            <Typography variant="body2" color="text.secondary">
              View and manage your posted job listings
            </Typography>
          </Box>
          
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => navigate('/recruiter/post-job')}
            sx={{ 
              borderRadius: 2,
              bgcolor: '#6366f1',
              '&:hover': { bgcolor: '#4f46e5' },
              px: 3,
              py: 1.2
            }}
          >
            Post New Job
          </Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        {jobs.length === 0 ? (
          <Paper sx={{ borderRadius: 3, p: 6, textAlign: 'center', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <Box sx={{ p: 2, borderRadius: '50%', bgcolor: '#eef2ff', display: 'inline-flex', mb: 2 }}>
              <Work sx={{ fontSize: 48, color: '#6366f1' }} />
            </Box>
            <Typography variant="h6" sx={{ mb: 1, color: '#1e293b' }}>
              No Jobs Posted Yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 400, mx: 'auto' }}>
              Start by posting your first job to attract talented candidates
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => navigate('/recruiter/post-job')}
              sx={{ bgcolor: '#6366f1', '&:hover': { bgcolor: '#4f46e5' } }}
            >
              Post Your First Job
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {jobs.map((job) => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} key={job._id}>
                <Paper sx={{ 
                  borderRadius: 3, 
                  overflow: 'hidden',
                  border: '1px solid #e2e8f0',
                  transition: 'all 0.3s ease',
                  '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 12px 24px -8px rgba(0, 0, 0, 0.15)' }
                }}>
                  <Box sx={{ p: 2.5 }}>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                      <Box display="flex" alignItems="center" gap={1.5}>
                        <Avatar sx={{ bgcolor: '#6366f1', width: 44, height: 44, fontWeight: 600 }}>
                          {job.company?.charAt(0) || 'J'}
                        </Avatar>
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1rem', color: '#1e293b' }}>
                            {job.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {job.company}
                          </Typography>
                        </Box>
                      </Box>
                      <Chip
                        label={job.approvalStatus}
                        color={getStatusColor(job.approvalStatus)}
                        size="small"
                        sx={{ fontWeight: 500, textTransform: 'capitalize' }}
                      />
                    </Box>

                    <Box display="flex" flexWrap="wrap" gap={1.5} mb={2}>
                      <Box display="flex" alignItems="center" gap={0.5}>
                        <LocationOn sx={{ fontSize: 16, color: '#64748b' }} />
                        <Typography variant="body2" color="text.secondary">{job.location}</Typography>
                      </Box>
                      <Box display="flex" alignItems="center" gap={0.5}>
                        <AttachMoney sx={{ fontSize: 16, color: '#64748b' }} />
                        <Typography variant="body2" color="text.secondary">{job.salary}</Typography>
                      </Box>
                    </Box>

                    <Typography variant="body2" sx={{ mb: 2, color: '#475569' }}>
                      {job.description?.substring(0, 80)}...
                    </Typography>

                    <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: '#f8fafc', display: 'flex', gap: 2, mb: 2 }}>
                      <Tooltip title="Total Applicants">
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <People sx={{ fontSize: 18, color: '#6366f1' }} />
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e293b' }}>
                            {job.analytics?.totalApplicants || 0}
                          </Typography>
                        </Box>
                      </Tooltip>
                      
                      <Tooltip title="Shortlisted">
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <TrendingUp sx={{ fontSize: 18, color: '#10b981' }} />
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#10b981' }}>
                            {job.analytics?.shortlisted || 0}
                          </Typography>
                        </Box>
                      </Tooltip>

                      <Tooltip title="Posted Date">
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <CalendarToday sx={{ fontSize: 16, color: '#64748b' }} />
                          <Typography variant="body2" color="text.secondary">
                            {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : 'N/A'}
                          </Typography>
                        </Box>
                      </Tooltip>
                    </Box>

                    <Box display="flex" flexWrap="wrap" gap={0.5} mb={2}>
                      {job.skillsRequired.slice(0, 3).map((skill, idx) => (
                        <Chip key={idx} label={skill} size="small" variant="outlined" sx={{ fontSize: '0.75rem' }} />
                      ))}
                      {job.skillsRequired.length > 3 && (
                        <Chip label={`+${job.skillsRequired.length - 3}`} size="small" variant="outlined" sx={{ fontSize: '0.75rem' }} />
                      )}
                    </Box>

                    <Box display="flex" gap={1}>
                      <Button
                        size="small"
                        startIcon={<Visibility />}
                        onClick={() => navigate(`/recruiter/applicants?job=${job._id}`)}
                        variant="contained"
                        sx={{ borderRadius: 1.5, bgcolor: '#6366f1', '&:hover': { bgcolor: '#4f46e5' }, flex: 1 }}
                      >
                        View ({job.analytics?.totalApplicants || 0})
                      </Button>
                      
                      <Tooltip title="Edit">
                        <IconButton 
                          size="small"
                          onClick={() => handleEdit(job)}
                          sx={{ border: '1px solid #e2e8f0', '&:hover': { bgcolor: '#eef2ff', borderColor: '#6366f1' } }}
                        >
                          <Edit fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      
                      <Tooltip title="Delete">
                        <IconButton 
                          size="small"
                          color="error"
                          onClick={() => { setSelectedJob(job); setDeleteDialogOpen(true); }}
                          sx={{ border: '1px solid #fee2e2', '&:hover': { bgcolor: '#fef2f2' } }}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}

        <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
          <DialogTitle sx={{ fontWeight: 'bold' }}>Delete Job</DialogTitle>
          <DialogContent>
            <Typography>Are you sure you want to delete "{selectedJob?.title}"? This action cannot be undone.</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleDelete} color="error" variant="contained">Delete</Button>
          </DialogActions>
        </Dialog>

        <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 'bold' }}>Edit Job</DialogTitle>
          <DialogContent>
            <TextField fullWidth label="Job Title" value={editFormData.title} onChange={(e) => setEditFormData({...editFormData, title: e.target.value})} sx={{ mt: 2 }} />
            <TextField fullWidth label="Description" multiline rows={4} value={editFormData.description} onChange={(e) => setEditFormData({...editFormData, description: e.target.value})} sx={{ mt: 2 }} />
            <TextField fullWidth label="Required Skills (comma-separated)" value={editFormData.skillsRequired} onChange={(e) => setEditFormData({...editFormData, skillsRequired: e.target.value})} sx={{ mt: 2 }} />
            <FormControl fullWidth sx={{ mt: 2 }}>
              <InputLabel>Experience</InputLabel>
              <Select value={editFormData.experience} onChange={(e) => setEditFormData({...editFormData, experience: e.target.value})} label="Experience">
                <MenuItem value="0-1 years">0-1 years</MenuItem>
                <MenuItem value="1-3 years">1-3 years</MenuItem>
                <MenuItem value="3-5 years">3-5 years</MenuItem>
                <MenuItem value="5+ years">5+ years</MenuItem>
              </Select>
            </FormControl>
            <TextField fullWidth label="Salary" value={editFormData.salary} onChange={(e) => setEditFormData({...editFormData, salary: e.target.value})} sx={{ mt: 2 }} />
            <TextField fullWidth label="Location" value={editFormData.location} onChange={(e) => setEditFormData({...editFormData, location: e.target.value})} sx={{ mt: 2 }} />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleUpdate} variant="contained">Update</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default RecruiterManageJobs;
