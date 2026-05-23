import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  Container, Typography, Box, Paper, Grid, Chip, Button, Avatar, 
  CircularProgress, Alert, Divider, Card, CardContent, Rating 
} from '@mui/material';
import { 
  LocationOn, Business, People, Language, ArrowBack, Work 
} from '@mui/icons-material';

const CompanyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [company, setCompany] = useState(null);
  const [companyJobs, setCompanyJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCompanyDetails();
  }, [id]);

  const fetchCompanyDetails = async () => {
    try {
      setLoading(true);
      
      const response = await axios.get(`http://localhost:5000/api/company/${id}`);
      const companyData = response.data;
      setCompany(companyData);
      setCompanyJobs(companyData.jobs || []);
    } catch (err) {
      console.error('Error fetching company:', err);
      setError('Failed to load company details. Please try again.');
    } finally {
      setLoading(false);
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
          onClick={() => navigate('/companies')}
          sx={{ mt: 2 }}
        >
          Back to Companies
        </Button>
      </Container>
    );
  }

  if (!company) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="warning">Company not found</Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => navigate('/companies')}
          sx={{ mb: 3, color: '#64748b' }}
        >
          Back to Companies
        </Button>

        <Grid container spacing={4}>
          {/* Main Company Info */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 4, borderRadius: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 3 }}>
                <Avatar 
                  sx={{ 
                    width: 100, 
                    height: 100, 
                    mr: 3, 
                    bgcolor: '#2563eb',
                    fontSize: '3rem',
                    fontWeight: 'bold'
                  }}
                >
                  {(company.name || 'C').charAt(0)}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#1a1a2e', mb: 1 }}>
                    {company.name}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Rating 
                      value={company.rating || 4.5} 
                      precision={0.1} 
                      readOnly
                      sx={{ '& .MuiRating-iconFilled': { color: '#f59e0b' } }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      {company.rating || '4.5'}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Grid container spacing={2} sx={{ mb: 4 }}>
                {company.location && (
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <LocationOn sx={{ color: '#2563eb' }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Location</Typography>
                        <Typography variant="body2" fontWeight="bold">{company.location}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                )}
                {company.industry && (
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Business sx={{ color: '#7c3aed' }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Industry</Typography>
                        <Typography variant="body2" fontWeight="bold">{company.industry}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                )}
                {company.size && (
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <People sx={{ color: '#10b981' }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Company Size</Typography>
                        <Typography variant="body2" fontWeight="bold">{company.size}+ employees</Typography>
                      </Box>
                    </Box>
                  </Grid>
                )}
                {company.founded && (
                  <Grid item xs={6} sm={3}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Founded</Typography>
                      <Typography variant="body2" fontWeight="bold">{company.founded}</Typography>
                    </Box>
                  </Grid>
                )}
              </Grid>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#1a1a2e' }}>
                About {company.name}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
                {company.description || 'No description available.'}
              </Typography>

              {company.website && (
                <Button 
                  variant="outlined" 
                  startIcon={<Language />}
                  href={company.website}
                  target="_blank"
                  sx={{ mt: 2 }}
                >
                  Visit Website
                </Button>
              )}
            </Paper>
          </Grid>

          {/* Company Jobs */}
          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                  Open Positions ({companyJobs.length})
                </Typography>
                <Box sx={{ maxHeight: 400, overflow: 'auto' }}>
                  {companyJobs.length === 0 ? (
                    <Typography color="text.secondary">
                      No open positions at the moment
                    </Typography>
                  ) : (
                    companyJobs.map((job) => (
                      <Box key={job._id} sx={{ mb: 2, p: 2, border: '1px solid #e5e7eb', borderRadius: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                          {job.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                          {job.location} • {job.experience}
                        </Typography>
                        <Typography variant="body2" sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>
                          {job.salary}
                        </Typography>
                      </Box>
                    ))
                  )}
                </Box>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<Work />}
onClick={() => navigate(`/jobs?company=${encodeURIComponent(company.name)}&companyId=${id}`)}
                  sx={{ mt: 2, bgcolor: '#2563eb' }}
                >
                  View All {companyJobs.length} Jobs
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default CompanyDetails;

