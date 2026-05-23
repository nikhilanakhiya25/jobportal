import React, { useState, useEffect, useContext, useCallback } from 'react';
import {
  Container, Typography, Grid, Card, CardContent, CardActions, Button, Chip, Box, Skeleton, Paper, TextField, Select, MenuItem, FormControl, InputLabel, Accordion, AccordionSummary, AccordionDetails, useTheme, useMediaQuery, Drawer, IconButton
} from '@mui/material';
import {
  Business, LocationOn, AttachMoney, Work, Send, Search, Star, FilterList, Close, ExpandMore as ExpandMoreIcon, Bookmark, BookmarkBorder
} from '@mui/icons-material';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(null);

  const [filters, setFilters] = useState({
    search: '',
    location: '',
    company: '',
    jobType: '',
    experience: '',
    salary: '',
    skills: '',
    page: 1
  });

  const [debouncedFilters, setDebouncedFilters] = useState(filters);

  const [appliedJobs, setAppliedJobs] = useState([]);
  const [wishlistJobs, setWishlistJobs] = useState([]);
  const [saving, setSaving] = useState(null);
  const { user } = useContext(AuthContext);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('newest');

  // Filter options
  const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'];
  const experiences = ['0-1 Year', '1-3 Years', '3-5 Years', '5-10 Years', '10+ Years'];
  const salaryRanges = ['', '0-5 LPA', '5-10 LPA', '10-15 LPA', '15-25 LPA', '25-40 LPA', '40+ LPA'].map(s => s || 'Any');

  const FilterSidebar = () => (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Filters</Typography>
        <Button size="small" onClick={() => setFilters({
          search: '',
          location: '',
          company: '',
          jobType: '',
          experience: '',
          salary: '',
          skills: '',
          page: 1
        })} sx={{ color: 'primary.main' }}>
          Clear All
        </Button>
      </Box>

      <Accordion defaultExpanded sx={{ boxShadow: 'none', '&:before': { display: 'none' } }}>
        <AccordionSummary sx={{ p: 0 }}>
          <Typography fontWeight="500">Search Jobs</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0 }}>
          <TextField
            fullWidth
            placeholder="Job title, keywords..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: <Search sx={{ mr: 1, color: 'action.active' }} />
            }}
          />
        </AccordionDetails>
      </Accordion>

      <Accordion sx={{ boxShadow: 'none', '&:before': { display: 'none' } }}>
        <AccordionSummary sx={{ p: 0 }}>
          <Typography fontWeight="500">Location</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0 }}>
          <TextField
            fullWidth
            placeholder="e.g., Bangalore"
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: <LocationOn sx={{ mr: 1, color: 'action.active' }} />
            }}
          />
        </AccordionDetails>
      </Accordion>

      <Accordion sx={{ boxShadow: 'none', '&:before': { display: 'none' } }}>
        <AccordionSummary sx={{ p: 0 }}>
          <Typography fontWeight="500">Job Type</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0 }}>
          <FormControl fullWidth sx={{ mb: 1 }}>
            <InputLabel>Job Type</InputLabel>
            <Select
              value={filters.jobType}
              label="Job Type"
              onChange={(e) => handleFilterChange('jobType', e.target.value)}
            >
              <MenuItem value="">Any Type</MenuItem>
              {jobTypes.map(type => (
                <MenuItem key={type} value={type}>{type}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </AccordionDetails>
      </Accordion>

      <Accordion sx={{ boxShadow: 'none', '&:before': { display: 'none' } }}>
        <AccordionSummary sx={{ p: 0 }}>
          <Typography fontWeight="500">Experience</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0 }}>
          <FormControl fullWidth sx={{ mb: 1 }}>
            <InputLabel>Experience</InputLabel>
            <Select
              value={filters.experience}
              label="Experience"
              onChange={(e) => handleFilterChange('experience', e.target.value)}
            >
              <MenuItem value="">Any Level</MenuItem>
              {experiences.map(exp => (
                <MenuItem key={exp} value={exp}>{exp}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </AccordionDetails>
      </Accordion>

      <Accordion sx={{ boxShadow: 'none', '&:before': { display: 'none' } }}>
        <AccordionSummary sx={{ p: 0 }}>
          <Typography fontWeight="500">Salary Range</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0 }}>
          <FormControl fullWidth sx={{ mb: 1 }}>
            <InputLabel>Salary Range</InputLabel>
            <Select
              value={filters.salary}
              label="Salary Range"
              onChange={(e) => handleFilterChange('salary', e.target.value)}
            >
              {salaryRanges.map((range, index) => (
                <MenuItem key={index} value={range === 'Any' ? '' : range}>
                  {range}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </AccordionDetails>
      </Accordion>

      <Accordion sx={{ boxShadow: 'none', '&:before': { display: 'none' } }}>
        <AccordionSummary sx={{ p: 0 }}>
          <Typography fontWeight="500">Skills</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0 }}>
          <TextField
            fullWidth
            placeholder="React, Node, Python"
            value={filters.skills}
            onChange={(e) => handleFilterChange('skills', e.target.value)}
            sx={{ mb: 1 }}
            InputProps={{
              startAdornment: <Star sx={{ mr: 1, color: 'action.active' }} />
            }}
          />
        </AccordionDetails>
      </Accordion>

      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 2, bgcolor: 'primary.main' }}
        onClick={() => setShowFilters(false)}
      >
        Apply Filters ({Object.values(filters).filter(Boolean).length || 0} active)
      </Button>
    </Box>
  );

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

// Debounce filters
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilters(filters);
    }, 500);
    return () => clearTimeout(timer);
  }, [filters]);

  // Fetch all jobs
  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
let url = 'http://localhost:5000/api/jobs';
  const params = new URLSearchParams(window.location.search);
  const companyId = params.get('companyId');
  const companyName = params.get('company');
  if (companyId) {
    url += `?companyId=${companyId}`;
  } else if (companyName) {
    url += `?company=${encodeURIComponent(companyName)}`;
  }
  const { data } = await axios.get(url);
      setJobs(data);
      setFilteredJobs(data);
    } catch (err) {
      console.error('Fetch jobs error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch wishlist
  const fetchWishlist = useCallback(async () => {
    if (!user) return;
    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.get('http://localhost:5000/api/dashboard/wishlist', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setWishlistJobs(data.map(j => j._id));
    } catch (err) {
      console.error('Fetch wishlist error:', err);
    }
  }, [user]);

  // Fetch applied jobs
  const fetchAppliedJobs = useCallback(async () => {
    if (!user) return;
    try {
      const token = localStorage.getItem('token');
const { data } = await axios.get('http://localhost:5000/api/dashboard/applications', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppliedJobs(data.map(app => app.job._id));
    } catch (err) {
      console.error('Fetch applied error:', err);
    }
  }, [user]);

  // Client-side filtering and sorting
  const applyFilters = useCallback((jobsList) => {
    let filtered = [...jobsList];

    // Search
    if (debouncedFilters.search) {
      const searchLower = debouncedFilters.search.toLowerCase();
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchLower) ||
        (job.description && job.description.toLowerCase().includes(searchLower)) ||
        (job.company && job.company.toLowerCase().includes(searchLower))
      );
    }

    // Location
    if (debouncedFilters.location) {
      filtered = filtered.filter(job =>
        job.location.toLowerCase().includes(debouncedFilters.location.toLowerCase())
      );
    }

    // Other filters (basic matching)
    if (debouncedFilters.jobType) filtered = filtered.filter(j => j.jobType === debouncedFilters.jobType);
    if (debouncedFilters.experience) filtered = filtered.filter(j => j.experienceLevel === debouncedFilters.experience);
    if (debouncedFilters.salary) filtered = filtered.filter(j => (j.salary || '').includes(debouncedFilters.salary));
    if (debouncedFilters.skills) {
      const skills = debouncedFilters.skills.toLowerCase().split(',').map(s => s.trim());
      filtered = filtered.filter(job => skills.some(skill => 
        (job.skillsRequired || []).some(req => req.toLowerCase().includes(skill))
      ));
    }

    // Sorting
    if (sortBy === 'newest') {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'salary-high-low') {
      filtered.sort((a, b) => (b.salary || '').localeCompare((a.salary || ''), undefined, { numeric: true }));
    } else if (sortBy === 'salary-low-high') {
      filtered.sort((a, b) => (a.salary || '').localeCompare((b.salary || ''), undefined, { numeric: true }));
    }

    setFilteredJobs(filtered);
  }, [debouncedFilters, sortBy]);

  // Apply to job
  const applyToJob = async (jobId) => {
    if (!user || appliedJobs.includes(jobId)) {
      alert(appliedJobs.includes(jobId) ? 'Already applied!' : 'Please login first');
      return;
    }
    try {
      setApplying(jobId);
      const token = localStorage.getItem('token');
await axios.post(`http://localhost:5000/api/jobs/${jobId}/apply`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchAppliedJobs();
      alert('Application submitted successfully!');
    } catch (err) {
      console.error('Apply error:', err.response?.data || err.message);
      alert(err.response?.data?.message || 'Failed to apply. Please try again.');
    } finally {
      setApplying(null);
    }
  };

  const toggleBookmark = async (jobId) => {
    if (!user) {
      alert('Please login to bookmark jobs');
      return;
    }
    try {
      setSaving(jobId);
      const token = localStorage.getItem('token');
      
      if (wishlistJobs.includes(jobId)) {
        // Remove from wishlist
        await axios.delete(`http://localhost:5000/api/dashboard/wishlist/${jobId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        // Add to wishlist
        await axios.post(`http://localhost:5000/api/dashboard/wishlist/${jobId}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      fetchWishlist();
    } catch (err) {
      console.error('Bookmark error:', err);
      alert('Failed to update bookmark');
    } finally {
      setSaving(null);
    }
  };


  // toggleBookmark function (new)
  // Main useEffects
  useEffect(() => {
    fetchJobs();
    if (user) {
      fetchWishlist();
      fetchAppliedJobs();
    }
  }, [fetchJobs, fetchWishlist, fetchAppliedJobs, user]);

  useEffect(() => {
    if (jobs.length > 0) {
      applyFilters(jobs);
    }
  }, [applyFilters]);

  // Add sort selector in JSX later if needed
  // const handleSortChange = (e) => setSortBy(e.target.value);

  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {[...Array(8)].map((_, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <Card sx={{ p: 3 }}>
                <Skeleton variant="circular" width={45} height={45} sx={{ mb: 2 }} />
                <Skeleton variant="text" sx={{ fontSize: '1.25rem', mb: 1 }} />
                <Skeleton variant="text" sx={{ fontSize: '0.875rem', mb: 2 }} />
                <Skeleton variant="rectangular" height={80} sx={{ mb: 2, borderRadius: 1 }} />
                <Skeleton variant="text" sx={{ fontSize: '0.75rem' }} />
                <Skeleton variant="rectangular" height={40} sx={{ mt: 1 }} />
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 6 }}>
        <Typography variant="h3" sx={{ fontWeight: 700 }}>
          Latest Jobs ({filteredJobs.length})
        </Typography>
      </Box>
      <Grid container spacing={3}>
        {/* Filters */}
        {!isMobile ? (
          <Grid item md={3}>
            <Paper sx={{ position: 'sticky', top: 80, p: 0, borderRadius: 2, boxShadow: 1 }}>
              <Box sx={{ bgcolor: 'primary.main', color: 'white', p: 2, borderRadius: '16px 16px 0 0' }}>
                <Typography variant="h6" fontWeight={700}>Filters</Typography>
              </Box>
              <FilterSidebar />
            </Paper>
          </Grid>
        ) : (
          <>
            <Button fullWidth startIcon={<FilterList />} onClick={() => setShowFilters(true)} variant="outlined" sx={{ mb: 3 }}>
              Filters ({Object.values(filters).filter(Boolean).length})
            </Button>
            <Drawer anchor="left" open={showFilters} onClose={() => setShowFilters(false)}>
              <FilterSidebar />
            </Drawer>
          </>
        )}
        <Grid item xs={12} md={9}>
          {filteredJobs.length === 0 ? (
            <Paper sx={{ p: 8, textAlign: 'center' }}>
              <Work sx={{ fontSize: 64, color: 'action.active', mb: 2 }} />
              <Typography variant="h5" gutterBottom>No jobs found</Typography>
              <Button variant="contained" onClick={() => setFilters({})}>Clear Filters</Button>
            </Paper>
          ) : (
            <Grid container spacing={3}>
              {filteredJobs.map(job => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={job._id}>
                  <Card sx={{ height: '100%', transition: 'all 0.2s ease', '&:hover': { transform: 'translateY(-4px)' } }}>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography variant="h6" fontWeight={600}>{job.title}</Typography>
                      {wishlistJobs.includes(job._id) ? (
                          <IconButton onClick={() => toggleBookmark(job._id)} size="small" disabled={saving === job._id}>
                            <Bookmark sx={{ color: 'warning.main' }} />
                          </IconButton>
                        ) : (
                          <IconButton onClick={() => toggleBookmark(job._id)} size="small" disabled={saving === job._id}>
                            <BookmarkBorder />
                          </IconButton>
                        )}
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{job.company} • {job.location}</Typography>
                      <Chip label={job.salary} size="small" sx={{ mb: 2 }} />
                      <Typography variant="body2" sx={{ mb: 2, lineHeight: 1.4 }}>{job.description?.substring(0, 100)}...</Typography>
                      <Box sx={{ mb: 2 }}>
                        {job.skillsRequired?.slice(0, 3).map(skill => (
                          <Chip key={skill} label={skill} size="small" sx={{ mr: 1, mb: 1 }} />
                        ))}
                      </Box>
                    </CardContent>
                    <CardActions>
                      <Button 
                        fullWidth 
                        variant="contained" 
                        onClick={() => applyToJob(job._id)}
                        disabled={applying === job._id || appliedJobs.includes(job._id)}
                      >
                        {appliedJobs.includes(job._id) ? 'Applied' : applying === job._id ? 'Applying...' : 'Apply Now'}
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Grid>
      </Grid>
    </Container>
  );
};

export default JobList;
