import React, { useState, useEffect, useCallback } from "react";
import { 
  Container, Typography, Grid, Card, CardContent, CardActions, Button, Chip, Box, 
  Alert, CircularProgress, Paper, TextField, Select, MenuItem, 
  FormControl, InputLabel, Pagination, Avatar, Drawer, IconButton, 
  useTheme, useMediaQuery
} from '@mui/material';
import InputAdornment from '@mui/material/InputAdornment';
import { 
  Business, LocationOn, AttachMoney, Work, Search, Star, FilterList, 
  Close, ArrowForward, TrendingUp, Schedule, Verified
} from '@mui/icons-material';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const ExploreJobs = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  
  const companyId = searchParams.get('companyId') || '';
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    location: '',
    company: '',
    companyId: companyId,
    salary: '',
    experience: '',
    skills: '',
    jobType: '',
    industry: ''
  });

  const [pagination, setPagination] = useState({ page: 1, itemsPerPage: 9, totalPages: 1 });

  const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'];
  const industries = ['Technology', 'Finance', 'Healthcare', 'E-Commerce', 'Education', 'Manufacturing', 'Media', 'Other'];
  const experienceLevels = ['Entry Level', 'Mid Level', 'Senior Level', 'Lead'];
  const salaryRanges = [
    { label: 'Any', value: '' },
    { label: '0-5 LPA', value: '0-5' },
    { label: '5-10 LPA', value: '5-10' },
    { label: '10-15 LPA', value: '10-15' },
    { label: '15-20 LPA', value: '15-20' },
    { label: '20-30 LPA', value: '20-30' },
    { label: '30+ LPA', value: '30+' }
  ];

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      params.append('limit', '1000');
      if (filters.companyId) {
        params.append('companyId', filters.companyId);
      }
      const response = await axios.get(`http://localhost:5000/api/jobs?${params.toString()}`);
      setJobs(response.data);
    } catch (err) {
      console.error('Failed to fetch jobs:', err);
    } finally { setLoading(false); }
  };

  const applyFilters = useCallback(() => {
    let filtered = [...jobs];
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(job => 
        job.title?.toLowerCase().includes(searchLower) || 
        job.company?.toLowerCase().includes(searchLower) || 
        job.description?.toLowerCase().includes(searchLower) || 
        job.skillsRequired?.some(skill => skill?.toLowerCase().includes(searchLower))
      );
    }
    if (filters.location) {
      filtered = filtered.filter(job => job.location?.toLowerCase().includes(filters.location.toLowerCase()));
    }
    if (filters.company) {
      filtered = filtered.filter(job => job.company?.toLowerCase().includes(filters.company.toLowerCase()));
    }
    if (filters.jobType) {
      filtered = filtered.filter(job => job.jobType?.toLowerCase() === filters.jobType.toLowerCase());
    }
    if (filters.industry) {
      filtered = filtered.filter(job => job.industry?.toLowerCase().includes(filters.industry.toLowerCase()));
    }
    if (filters.skills) {
      filtered = filtered.filter(job => job.skillsRequired?.some(skill => skill?.toLowerCase().includes(filters.skills.toLowerCase())));
    }
    
    if (sortBy === 'newest') {
      filtered.sort((a, b) => new Date(b.postedDate || 0) - new Date(a.postedDate || 0));
    } else if (sortBy === 'salary-high') {
      filtered.sort((a, b) => {
        const salaryA = parseInt(a.salary?.split('-')[0] || 0);
        const salaryB = parseInt(b.salary?.split('-')[0] || 0);
        return salaryB - salaryA;
      });
    } else if (sortBy === 'salary-low') {
      filtered.sort((a, b) => {
        const salaryA = parseInt(a.salary?.split('-')[1] || a.salary?.split('-')[0] || 0);
        const salaryB = parseInt(b.salary?.split('-')[1] || b.salary?.split('-')[0] || 0);
        return salaryA - salaryB;
      });
    }
    
    setFilteredJobs(filtered);
    setPagination(prev => ({ ...prev, totalPages: Math.ceil(filtered.length / prev.itemsPerPage), page: 1 }));
  }, [jobs, filters, sortBy]);

  useEffect(() => { fetchJobs(); }, []);
  useEffect(() => { applyFilters(); }, [jobs, filters, sortBy, applyFilters]);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
    const params = new URLSearchParams(searchParams);
    if (field === 'search') {
      if (value) params.set('search', value);
      else params.delete('search');
    } else if (field === 'companyId') {
      if (value) params.set('companyId', value);
      else params.delete('companyId');
    }
    setSearchParams(params);
  };

  const clearFilters = () => {
    setFilters({ search: '', location: '', company: '', salary: '', experience: '', skills: '', jobType: '', industry: '' });
    setSearchParams({});
    setSortBy('newest');
  };

  const handlePageChange = (event, value) => {
    setPagination(prev => ({ ...prev, page: value }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPaginatedJobs = () => {
    const startIndex = (pagination.page - 1) * pagination.itemsPerPage;
    return filteredJobs.slice(startIndex, startIndex + pagination.itemsPerPage);
  };

  const activeFiltersCount = Object.values(filters).filter(v => v).length;

  const FilterContent = () => (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>Filters</Typography>
        <Button size="small" onClick={clearFilters} sx={{ color: '#2563eb' }}>Clear All</Button>
      </Box>
      
      <TextField fullWidth label="Search Jobs" value={filters.search} onChange={(e) => handleFilterChange('search', e.target.value)} placeholder="Job title, keywords..." sx={{ mb: 3 }} InputProps={{ startAdornment: (<InputAdornment position="start"><Search /></InputAdornment>) }} />
      <TextField fullWidth label="Location" value={filters.location} onChange={(e) => handleFilterChange('location', e.target.value)} placeholder="e.g., Bangalore" sx={{ mb: 3 }} InputProps={{ startAdornment: (<InputAdornment position="start"><LocationOn /></InputAdornment>) }} />
      <TextField fullWidth label="Company" value={filters.company} onChange={(e) => handleFilterChange('company', e.target.value)} placeholder="Company name" sx={{ mb: 3 }} InputProps={{ startAdornment: (<InputAdornment position="start"><Business /></InputAdornment>) }} />
      
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Job Type</InputLabel>
        <Select value={filters.jobType} label="Job Type" onChange={(e) => handleFilterChange('jobType', e.target.value)}>
          <MenuItem value="">All Types</MenuItem>
          {jobTypes.map(type => (<MenuItem key={type} value={type}>{type}</MenuItem>))}
        </Select>
      </FormControl>
      
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Industry</InputLabel>
        <Select value={filters.industry} label="Industry" onChange={(e) => handleFilterChange('industry', e.target.value)}>
          <MenuItem value="">All Industries</MenuItem>
          {industries.map(ind => (<MenuItem key={ind} value={ind}>{ind}</MenuItem>))}
        </Select>
      </FormControl>
      
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Experience</InputLabel>
        <Select value={filters.experience} label="Experience" onChange={(e) => handleFilterChange('experience', e.target.value)}>
          <MenuItem value="">All Levels</MenuItem>
          {experienceLevels.map(level => (<MenuItem key={level} value={level}>{level}</MenuItem>))}
        </Select>
      </FormControl>
      
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Salary Range</InputLabel>
        <Select value={filters.salary} label="Salary Range" onChange={(e) => handleFilterChange('salary', e.target.value)}>
          {salaryRanges.map(range => (<MenuItem key={range.value} value={range.value}>{range.label}</MenuItem>))}
        </Select>
      </FormControl>
      
      <TextField fullWidth label="Skills" value={filters.skills} onChange={(e) => handleFilterChange('skills', e.target.value)} placeholder="e.g., React, Python" sx={{ mb: 3 }} InputProps={{ startAdornment: (<InputAdornment position="start"><Verified /></InputAdornment>) }} />
    </Box>
  );

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress sx={{ color: '#2563eb' }} />
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="xl">
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>Explore Jobs</Typography>
          <Typography variant="h6" color="text.secondary">Find your dream job from {filteredJobs.length} available positions</Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
            <TextField size="small" placeholder="Search jobs..." value={filters.search} onChange={(e) => handleFilterChange('search', e.target.value)} sx={{ minWidth: 250 }} InputProps={{ startAdornment: (<InputAdornment position="start"><Search /></InputAdornment>) }} />
            
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <Select value={filters.jobType} onChange={(e) => handleFilterChange('jobType', e.target.value)}>
                {jobTypes.map(type => (<MenuItem key={type} value={type}>{type}</MenuItem>))}
              </Select>
            </FormControl>
            
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <Select value={filters.industry} onChange={(e) => handleFilterChange('industry', e.target.value)}>
                {industries.map(ind => (<MenuItem key={ind} value={ind}>{ind}</MenuItem>))}
              </Select>
            </FormControl>
            
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)} startAdornment={<TrendingUp sx={{ mr: 1, color: 'text.secondary' }} />}>
                <MenuItem value="newest">Newest First</MenuItem>
                <MenuItem value="salary-high">Salary: High to Low</MenuItem>
                <MenuItem value="salary-low">Salary: Low to High</MenuItem>
              </Select>
            </FormControl>
            
            {activeFiltersCount > 0 && (<Button variant="outlined" color="error" size="small" onClick={clearFilters} sx={{ ml: 'auto' }}>Clear Filters ({activeFiltersCount})</Button>)}
            
            {isMobile && (<Button variant="outlined" startIcon={<FilterList />} onClick={() => setFilterDrawerOpen(true)}>More Filters</Button>)}
          </Box>
        </Paper>

        <Grid container spacing={3}>
          {!isMobile && (
            <Grid item xs={12} md={3}>
              <Paper sx={{ position: 'sticky', top: 20, borderRadius: 2, overflow: 'hidden' }}>
                <Box sx={{ bgcolor: '#2563eb', color: 'white', p: 2 }}><Typography variant="h6" sx={{ fontWeight: 'bold' }}>Filter Jobs</Typography></Box>
                <FilterContent />
              </Paper>
            </Grid>
          )}
          
          <Grid item xs={12} md={isMobile ? 12 : 9}>
            {filteredJobs.length === 0 ? (
              <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 2 }}>
                <Work sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h5" gutterBottom sx={{ color: '#1a1a2e' }}>No jobs found</Typography>
                <Button variant="contained" onClick={clearFilters} sx={{ bgcolor: '#2563eb', mt: 2 }}>Clear All Filters</Button>
              </Paper>
            ) : (
              <>
                <Grid container spacing={3}>
                  {getPaginatedJobs().map((job) => (
                    <Grid item xs={6} sm={6} md={3} key={job._id}>
                      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'all 0.3s ease', borderRadius: 2, border: '1px solid #e0e0e0', '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 12px 24px rgba(0,0,0,0.15)', borderColor: '#2563eb' } }}>
                        <CardContent sx={{ flexGrow: 1, p: 3 }}>
                          <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                            <Avatar sx={{ bgcolor: '#2563eb', mr: 2, width: 48, height: 48 }}>{(job.company || 'J').charAt(0)}</Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1rem', color: '#1a1a2e' }}>{job.title}</Typography>
                              <Typography variant="body2" color="text.secondary">{job.company}</Typography>
                            </Box>
                            {job.isPremium && <Chip icon={<Star />} label="Premium" size="small" sx={{ bgcolor: '#f59e0b', color: 'white' }} />}
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 0.5 }}><LocationOn sx={{ fontSize: 18, color: '#2563eb' }} /><Typography variant="body2" color="text.secondary">{job.location}</Typography></Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 0.5 }}><AttachMoney sx={{ fontSize: 18, color: '#10b981' }} /><Typography variant="body2" sx={{ fontWeight: 600, color: '#10b981' }}>{job.salary}</Typography></Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 0.5 }}><Schedule sx={{ fontSize: 18, color: '#7c3aed' }} /><Typography variant="body2" color="text.secondary">{job.experience}</Typography></Box>
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1 }}>
                            {job.skillsRequired?.slice(0, 3).map((skill) => (<Chip key={skill} label={skill} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />))}
                            {job.skillsRequired?.length > 3 && (<Chip label={`+${job.skillsRequired.length - 3}`} size="small" variant="outlined" sx={{ fontSize: '0.7rem', borderColor: '#2563eb', color: '#2563eb' }} />)}
                          </Box>
                          {job.jobType && <Chip label={job.jobType} size="small" sx={{ mt: 1, bgcolor: '#f0f9ff', color: '#2563eb' }} />}
                        </CardContent>
                        <CardActions sx={{ p: 2, pt: 0 }}>
                          <Button 
                            fullWidth 
                            variant="contained" 
                            endIcon={<ArrowForward />} 
                            component={RouterLink}
                            to={`/jobs/${job._id}`}
                            sx={{ bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' }, borderRadius: 2 }}
                          >
                            View Details
                          </Button>
                        </CardActions>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
                {pagination.totalPages > 1 && (<Box display="flex" justifyContent="center" sx={{ mt: 4 }}><Pagination count={pagination.totalPages} page={pagination.page} onChange={handlePageChange} color="primary" size="large" /></Box>)}
              </>
            )}
          </Grid>
        </Grid>
      </Container>
      
      <Drawer anchor="right" open={filterDrawerOpen} onClose={() => setFilterDrawerOpen(false)}>
        <Box sx={{ width: 320, height: '100%', overflow: 'auto' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderBottom: '1px solid #e0e0e0', bgcolor: '#2563eb', color: 'white' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Filters</Typography>
            <IconButton onClick={() => setFilterDrawerOpen(false)} sx={{ color: 'white' }}><Close /></IconButton>
          </Box>
          <FilterContent />
          <Box sx={{ p: 2, borderTop: '1px solid #e0e0e0' }}>
            <Button fullWidth variant="contained" onClick={() => setFilterDrawerOpen(false)} sx={{ bgcolor: '#2563eb' }}>Show {filteredJobs.length} Jobs</Button>
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
};

export default ExploreJobs;
