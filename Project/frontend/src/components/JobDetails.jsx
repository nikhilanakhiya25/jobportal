
import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import { 
  Container, Typography, Box, Paper, Grid, Chip, Button, Avatar, 
  CircularProgress, Alert, Divider, Card, CardContent 
} from '@mui/material';
import { 
  LocationOn, AttachMoney, Work, Schedule, ArrowBack, Business, 
  CheckCircle, Send, Star 
} from '@mui/icons-material';
import { AuthContext } from '../context/AuthContext';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useContext(AuthContext);
  
  const [job, setJob] = useState(null);
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  useEffect(() => {
    fetchUserJobStatus();
  }, [id, isAuthenticated, user]);

  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      
      // Fetch job details
      const jobResponse = await axios.get(`http://localhost:5000/api/jobs/${id}`);
      setJob(jobResponse.data);
      
      // Try to fetch company details if available
      if (jobResponse.data.company) {
        try {
          const companyResponse = await axios.get(`http://localhost:5000/api/company/${jobResponse.data.company}`);
          setCompany(companyResponse.data);
        } catch (err) {
          console.log('Company not found');
        }
      }
      
    } catch (err) {
      console.error('Error fetching job:', err);
      setError('Failed to load job details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      setApplying(true);
      const token = localStorage.getItem('token');
      
      await axios.post(
        `http://localhost:5000/api/jobs/${id}/apply`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setApplied(true);
      setSaveMessage('✅ Successfully applied for this job!');
    } catch (err) {
      console.error('Error applying:', err);
      setError(err.response?.data?.message || 'Failed to apply. You may have already applied.');
    } finally {
      setApplying(false);
    }
  };

  const fetchUserJobStatus = async () => {
    if (!isAuthenticated || !user) return;

    try {
      const token = localStorage.getItem('token');
      
      // Check wishlist status
      try {
        const wishlistRes = await axios.get('http://localhost:5000/api/dashboard/wishlist', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsInWishlist(wishlistRes.data.some(job => job._id === id));
      } catch (wishlistErr) {
        console.log('Wishlist fetch failed:', wishlistErr);
        setIsInWishlist(false);
      }
    } catch (err) {
      console.error('Status check error:', err);
    }
  };

  const handleSaveJob = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      setSaving(true);
      setSaveMessage('');
      const token = localStorage.getItem('token');

      if (isInWishlist) {
        // Remove from wishlist
        await axios.delete(`http://localhost:5000/api/dashboard/wishlist/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsInWishlist(false);
        setSaveMessage('📂 Removed from wishlist');
      } else {
        // Add to wishlist
        await axios.post(`http://localhost:5000/api/dashboard/wishlist/${id}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsInWishlist(true);
        setSaveMessage('⭐ Added to wishlist');
      }
    } catch (err) {
      console.error('Save job error:', err);
      setSaveMessage('❌ Failed to update wishlist');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress sx={{ color: '#2563eb' }} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => navigate('/jobs')}
          sx={{ mt: 2 }}
        >
          Back to Jobs
        </Button>
      </Container>
    );
  }

  if (!job) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="warning">Job not found</Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Back Button */}
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => navigate('/jobs')}
          sx={{ mb: 3, color: '#64748b' }}
        >
          Back to Jobs
        </Button>

        <Grid container spacing={4}>
          {/* Main Job Details */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 4, borderRadius: 3 }}>
              {/* Job Header */}
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 3 }}>
                <Avatar 
                  sx={{ 
                    width: 80, 
                    height: 80, 
                    mr: 3, 
                    bgcolor: '#2563eb',
                    fontSize: '2rem'
                  }}
                >
                  {(job.company || 'J').charAt(0)}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1a1a2e', mb: 1 }}>
                    {job.title}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                    <Typography variant="h6" color="text.secondary">
                      {job.company}
                    </Typography>
                    {job.isPremium && (
                      <Chip 
                        icon={<Star />} 
                        label="Premium" 
                        size="small" 
                        sx={{ bgcolor: '#f59e0b', color: 'white' }} 
                      />
                    )}
                  </Box>
                </Box>
              </Box>

              {/* Quick Info */}
              <Grid container spacing={2} sx={{ mb: 4 }}>
                <Grid item xs={6} sm={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationOn sx={{ color: '#2563eb' }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">Location</Typography>
                      <Typography variant="body2" fontWeight="bold">{job.location}</Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AttachMoney sx={{ color: '#10b981' }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">Salary</Typography>
                      <Typography variant="body2" fontWeight="bold">{job.salary}</Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Work sx={{ color: '#7c3aed' }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">Experience</Typography>
                      <Typography variant="body2" fontWeight="bold">{job.experience}</Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Schedule sx={{ color: '#f59e0b' }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">Posted</Typography>
                      <Typography variant="body2" fontWeight="bold">
                        {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : 'Recently'}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>

              <Divider sx={{ my: 3 }} />

              {/* Job Description */}
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#1a1a2e' }}>
                Job Description
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
                {job.description || 'No description provided.'}
              </Typography>

              {/* Skills Required */}
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#1a1a2e' }}>
                Required Skills
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
                {job.skillsRequired?.map((skill, index) => (
                  <Chip 
                    key={index} 
                    label={skill} 
                    sx={{ 
                      bgcolor: '#e0e7ff', 
                      color: '#3730a3',
                      fontWeight: 500
                    }} 
                  />
                ))}
              </Box>

              {/* Additional Details */}
              {job.jobType && (
                <>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#1a1a2e' }}>
                    Job Type
                  </Typography>
                  <Chip label={job.jobType} sx={{ mb: 4, bgcolor: '#f0f9ff', color: '#2563eb' }} />
                </>
              )}
            </Paper>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            {/* Apply Card */}
            <Card sx={{ borderRadius: 3, mb: 3, position: 'sticky', top: 20 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                  Interested in this job?
                </Typography>
                
{applied ? (
                  <Alert severity="success" icon={<CheckCircle />} sx={{ mb: 1.5 }}>
                    You have already applied to this job!
                  </Alert>
                ) : (
                  <>
                    {saveMessage && (
                      <Alert severity="info" sx={{ mb: 1.5 }} onClose={() => setSaveMessage('')}>
                        {saveMessage}
                      </Alert>
                    )}
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      startIcon={<Send />}
                      onClick={handleApply}
                      disabled={applying || (user?.role === 'recruiter' || user?.role === 'admin')}
                      sx={{ 
                        bgcolor: '#2563eb',
                        '&:hover': { bgcolor: '#1d4ed8' },
                        py: 1.5,
                        borderRadius: 2,
                        mb: 1.5
                      }}
                    >
                      {applying ? 'Applying...' : 'Apply Now'}
                    </Button>
                    <Button
                      fullWidth
                      variant="outlined"
                      size="large"
                      startIcon={isInWishlist ? <Star sx={{ color: '#f59e0b' }} /> : <Star />}
                      onClick={handleSaveJob}
                      disabled={saving || (user?.role === 'recruiter' || user?.role === 'admin')}
                      sx={{ 
                        borderColor: '#f59e0b',
                        color: '#f59e0b',
                        '&:hover': { 
                          borderColor: '#d97706',
                          color: '#d97706',
                          bgcolor: '#fef3c7'
                        },
                        py: 1.5,
                        borderRadius: 2
                      }}
                    >
                      {saving ? 'Saving...' : isInWishlist ? 'Saved' : 'Save Job'}
                    </Button>
                  </>
                )}
  
                
                {user?.role === 'recruiter' || user?.role === 'admin' ? (
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block', textAlign: 'center' }}>
                    Recruiters and admins cannot apply to jobs
                  </Typography>
                ) : !isAuthenticated ? (
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block', textAlign: 'center' }}>
                    Login to apply for this job
                  </Typography>
                ) : null}
              </CardContent>
            </Card>

            {/* Company Card */}
            {company && (
              <Paper sx={{ p: 3, borderRadius: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                  About {company.name}
                </Typography>
                
                {company.industry && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" color="text.secondary">Industry</Typography>
                    <Typography variant="body2">{company.industry}</Typography>
                  </Box>
                )}
                
                {company.description && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" color="text.secondary">Description</Typography>
                    <Typography variant="body2">
                      {company.description.length > 150 
                        ? company.description.substring(0, 150) + '...' 
                        : company.description}
                    </Typography>
                  </Box>
                )}
                
                {company.size && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" color="text.secondary">Company Size</Typography>
                    <Typography variant="body2">{company.size} employees</Typography>
                  </Box>
                )}
                
                {company.website && (
                  <Button 
                    variant="outlined" 
                    fullWidth
                    href={company.website}
                    target="_blank"
                    sx={{ mt: 1 }}
                  >
                    Visit Website
                  </Button>
                )}
              </Paper>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default JobDetails;


