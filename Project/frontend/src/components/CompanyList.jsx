import React, { useState, useEffect } from 'react';
import {
  Alert,
  Container, Typography, Grid, Card, Button, Box, TextField, Chip, Pagination,
  Avatar, Paper, Rating, Drawer, IconButton, ToggleButton, ToggleButtonGroup, Slider,
  Skeleton
} from '@mui/material';
import {
  Search as SearchIcon, FilterList, ViewList, ViewModule, Close, BusinessCenter, LocationOn, Group
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import axios from 'axios';

const FeaturedCarousel = ({ companies }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % companies.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [companies.length]);

  return (
    <Box sx={{ position: 'relative', height: 300, mb: 6, overflow: 'hidden' }}>
      <Box sx={{ display: 'flex', height: '100%' }}>
        {companies.slice(0, 6).map((company, index) => (
          <Paper
            key={company._id}
            component={RouterLink}
            to={`/companies/${company._id}`}
            sx={{
              flex: 1,
              p: 3,
              mx: 1,
              cursor: 'pointer',
              opacity: currentIndex === index ? 1 : 0.6,
              transform: currentIndex === index ? 'scale(1.05)' : 'scale(1)',
              transition: 'all 0.5s ease',
              '&:hover': { opacity: 1, transform: 'scale(1.02)' }
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Avatar sx={{ width: 64, height: 64, bgcolor: 'primary.main' }}>
                {company.name?.charAt(0).toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="h6" fontWeight="bold">{company.name}</Typography>
                <Rating value={company.rating || 4.2} readOnly size="small" />
                <Typography variant="body2" color="text.secondary">
                  {company.jobCount || 0} Open Jobs
                </Typography>
              </Box>
            </Box>
          </Paper>
        ))}
      </Box>
      <Box sx={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 1 }}>
        {companies.slice(0, 6).map((_, index) => (
          <Box
            key={index}
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: currentIndex === index ? 'primary.main' : 'grey.300',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </Box>
    </Box>
  );
};

const CompanyList = () => {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState('');
  const [location, setLocation] = useState('');
const [size, setSize] = useState([1, 10000]);
  const [sizeValue, setSizeValue] = useState([1, 10000]);
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [error, setError] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);

  console.log('CompanyList mounted - filters:', { search, industry, location, size, page });

const fetchCompanies = async () => {
  try {
    setLoading(true);
    const params = new URLSearchParams();
    params.append('page', page.toString());
    params.append('limit', (viewMode === 'grid' ? 24 : 12).toString());
    
    if (industry) params.append('industry', industry);
    if (location) params.append('location', location);
    if (size.length === 2) {
      params.append('sizeMin', size[0].toString());
      params.append('sizeMax', size[1].toString());
    }
    if (search) params.append('search', search);

    console.log('API params:', Object.fromEntries(params));
    
    const response = await axios.get('/api/company?' + params.toString());
    console.log('API Response:', response.data);
    setApiResponse(response.data);
    setCompanies(response.data.data || response.data || []);
    setError('');
    setTotalPages(response.data.totalPages || 1);
    setTotalCount(response.data.totalCount || response.data.length || 0);
  } catch (err) {
    console.error('Fetch error:', err.response?.data || err.message);
    setError(err.response?.data?.message || err.message || 'Failed to load companies.');
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchCompanies();
  }, [search, industry, location, size[0], size[1], viewMode, page]);

  const handleSearch = () => {
    setPage(1);
  };

  const handleIndustryClick = (newIndustry) => {
    setIndustry(newIndustry);
    setDrawerOpen(false);
  };

  const handleLocationClick = (newLocation) => {
    setLocation(newLocation);
    setDrawerOpen(false);
  };

  const industries = ['all', 'Technology', 'Finance', 'Healthcare', 'E-commerce', 'Consulting'];
  const locations = ['all', 'Bangalore', 'Mumbai', 'Hyderabad', 'Pune', 'Chennai'];

  const featuredCompanies = companies.slice(0, 6);

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh' }}>
      <Container maxWidth="lg">
        {/* Hero */}
        <Paper sx={{ 
          p: { xs: 4, md: 6 }, 
          mt: -8, 
          mb: 6, 
          borderRadius: '24px 24px 24px 0', 
          bgcolor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          position: 'relative',
          zIndex: 1
        }}>
          <Typography variant="h2" gutterBottom align="center" fontWeight="bold">
            Discover Top Companies
          </Typography>
          <Typography variant="h6" align="center" sx={{ opacity: 0.9, mb: 4 }}>
            Join 50K+ professionals at India's leading companies
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', lg: 'row' }, alignItems: 'center' }}>
            <TextField
              fullWidth
              placeholder="Search 750+ companies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{ 
                startAdornment: <SearchIcon sx={{ color: 'rgba(255,255,255,0.7)' }} />,
                sx: { bgcolor: 'rgba(255,255,255,0.1)', color: 'white' }
              }}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              sx={{ maxWidth: 500 }}
            />
            <Button variant="contained" size="large" onClick={handleSearch}>
              Search Companies
            </Button>
          </Box>
        </Paper>

        {/* Controls */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="h4">
            Companies ({totalCount} total, {companies.length} shown)
          </Typography>
{error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
              <Button onClick={fetchCompanies} sx={{ ml: 2 }} variant="outlined" size="small">
                Retry
              </Button>
              <details style={{ marginLeft: 8 }}>
                <summary>Debug</summary>
                <pre>{JSON.stringify({ companies: companies.length, totalCount, apiResponse }, null, 2)}</pre>
              </details>
            </Alert>
          )}
          {!loading && companies.length === 0 && !error && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              No companies visible. Check browser console (F12) for API response. Data exists in DB (50 companies).
            </Alert>
          )}

          <Box sx={{ display: 'flex', gap: 2 }}>
            <ToggleButtonGroup value={viewMode} onChange={(_, value) => setViewMode(value)} exclusive>
              <ToggleButton value="grid"><ViewModule /></ToggleButton>
              <ToggleButton value="list"><ViewList /></ToggleButton>
            </ToggleButtonGroup>
            <Button variant="outlined" startIcon={<FilterList />} onClick={() => setDrawerOpen(true)}>
              Filters
            </Button>
          </Box>
        </Box>

        {/* Featured Carousel */}
        {featuredCompanies.length > 0 && (
          <>
            <Typography variant="h5" gutterBottom>Featured Companies</Typography>
            <FeaturedCarousel companies={featuredCompanies} />
          </>
        )}

        {/* Content Grid/List */}
        <Grid container spacing={3}>
          {loading ? (
            Array.from({ length: viewMode === 'grid' ? 12 : 6 }).map((_, i) => (
              <Grid item xs={12} lg={viewMode === 'grid' ? 3 : 12} key={i}>
                <Card sx={{ p: 3, height: viewMode === 'grid' ? 280 : 'auto' }}>
                  <Skeleton variant="circular" width={64} height={64} sx={{ mb: 2 }} />
                  <Skeleton height={24} sx={{ mb: 1, width: '60%' }} />
                  <Skeleton height={16} sx={{ width: '40%' }} />
                </Card>
              </Grid>
            ))
          ) : companies.map((company) => (
            <Grid item xs={12} lg={viewMode === 'grid' ? 3 : 12} key={company._id}>
              {viewMode === 'grid' ? (
                <Card sx={{ 
                  height: 320, 
                  p: 3,
                  transition: 'all 0.3s',
                  borderRadius: 3,
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.12)'
                  }
                }}>
                  <Avatar sx={{ width: 72, height: 72, mx: 'auto', mb: 2, bgcolor: 'primary.main' }}>
                    {company.name?.charAt(0).toUpperCase()}
                  </Avatar>
                  <Typography variant="h6" align="center" fontWeight="bold" gutterBottom>
                    {company.name}
                  </Typography>
                  <Rating value={company.rating || 4.2} readOnly sx={{ mb: 1 }} />
                  <Chip label={`${company.jobCount || 0} jobs`} color="primary" size="small" sx={{ mb: 2 }} />
                  <Typography variant="body2" align="center" color="text.secondary">
                    {company.location}
                  </Typography>
                  <Button 
                    fullWidth 
                    variant="contained" 
                    component={RouterLink} 
                    to={`/companies/${company._id}`}
                    sx={{ mt: 2, borderRadius: 2 }}
                  >
                    View Profile
                  </Button>
                </Card>
              ) : (
                <Paper sx={{ 
                  p: 4, 
                  mb: 2, 
                  display: 'flex', 
                  gap: 4, 
                  borderRadius: 3,
                  '&:hover': {
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                  }
                }}>
                  <Avatar sx={{ width: 96, height: 96, bgcolor: 'primary.main' }}>
                    {company.name?.charAt(0).toUpperCase()}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h5" fontWeight="bold">{company.name}</Typography>
                    <Box sx={{ display: 'flex', gap: 2, mt: 1, mb: 2 }}>
                      <Chip icon={<BusinessCenter />} label={company.industry || 'Technology'} />
                      <Chip icon={<LocationOn />} label={company.location} />
                      <Chip icon={<Group />} label={`${company.size || '1000+'} employees`} />
                    </Box>
                    <Typography variant="body1" sx={{ mb: 2 }}>
                      {company.description?.slice(0, 150)}...
                    </Typography>
                    <Rating value={company.rating || 4.2} precision={0.1} readOnly />
                    <Typography variant="body2" color="text.secondary">
                      {company.jobCount || 0} open positions
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 120 }}>
                    <Button variant="outlined" size="small">Follow</Button>
                    <Button 
                      variant="contained" 
                      component={RouterLink} 
                      to={`/companies/${company._id}`}
                      size="small"
                    >
                      View Profile
                    </Button>
                  </Box>
                </Paper>
              )}
            </Grid>
          ))}
        </Grid>

        {/* Pagination */}
        <Box sx={{ mt: 8, display: 'flex', justifyContent: 'center' }}>
          <Pagination 
            count={totalPages} 
            page={page} 
            onChange={(_, value) => setPage(value)}
            color="primary" 
            size="large"
          />
        </Box>

        {/* Sidebar Filters */}
        <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
          <Box sx={{ width: 320, p: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
              <Typography variant="h6" fontWeight="bold">Filters</Typography>
              <IconButton onClick={() => setDrawerOpen(false)}><Close /></IconButton>
            </Box>
            <Typography variant="subtitle1" gutterBottom sx={{ mb: 2 }}>Industry</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
              {industries.map((ind) => (
                <Chip
                  key={ind}
                  label={ind}
                  onClick={() => handleIndustryClick(ind)}
                  sx={{ 
                    px: 2, py: 1,
                    ...(industry === ind && { bgcolor: 'primary.main', color: 'white' })
                  }}
                />
              ))}
            </Box>
            <Typography variant="subtitle1" gutterBottom sx={{ mb: 2 }}>Location</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
              {locations.map((loc) => (
                <Chip
                  key={loc}
                  label={loc}
                  onClick={() => handleLocationClick(loc)}
                  sx={{ 
                    px: 2, py: 1,
                    ...(location === loc && { bgcolor: 'primary.main', color: 'white' })
                  }}
                />
              ))}
            </Box>
            <Typography variant="subtitle1" gutterBottom sx={{ mb: 2 }}>Company Size</Typography>
            <Slider
value={sizeValue}
onChange={(event, newValue) => {
  setSizeValue(newValue);
  setSize(newValue);
}}
              valueLabelDisplay="auto"
              min={1}
              max={10000}
              marks={[{ value: 1, label: '1' }, { value: 1000, label: '1K' }, { value: 10000, label: '10K+' }]}
            />
            <Button fullWidth variant="contained" sx={{ mt: 3 }} onClick={() => setDrawerOpen(false)}>
              Apply Filters
            </Button>
          </Box>
        </Drawer>
      </Container>
    </Box>
  );
};

export default CompanyList;

