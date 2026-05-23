import React, { useState, useEffect } from 'react';
import { 
  Container, Typography, Button, Grid, Card, CardContent, Box, 
  Paper, TextField, InputAdornment, Chip, Avatar, CircularProgress,
  AppBar, Toolbar, IconButton, Menu, MenuItem, useMediaQuery, 
  useTheme,
  Fab
} from '@mui/material';
import { 
  Work, Search, LocationOn, AttachMoney, Star, ArrowForward, KeyboardArrowRight, TrendingUp,
  Menu as MenuIcon, CheckCircle, Code, DesignServices, Engineering,
  AccountBalance, HealthAndSafety, School,
  Business, People, Security
} from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const navigate = useNavigate();
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    fetchFeaturedJobs();
  }, []);

  const fetchFeaturedJobs = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/jobs?limit=6');
      setFeaturedJobs(response.data);
    } catch (err) {
      console.error('Failed to fetch jobs:', err);
      // Fallback data if API fails
      setFeaturedJobs([
        { _id: '1', title: 'Senior React Developer', company: 'TechCorp Inc.', location: 'Bangalore, Karnataka', salary: '15-25 LPA', skillsRequired: ['React', 'JavaScript', 'Node.js'], experience: '3-5 years', jobType: 'Full-time' },
        { _id: '2', title: 'Full Stack Developer', company: 'StartupHub', location: 'Hyderabad, Telangana', salary: '12-20 LPA', skillsRequired: ['MERN Stack', 'MongoDB', 'Express'], experience: '2-4 years', jobType: 'Full-time' },
        { _id: '3', title: 'Data Scientist', company: 'DataTech Solutions', location: 'Pune, Maharashtra', salary: '18-30 LPA', skillsRequired: ['Python', 'Machine Learning', 'TensorFlow'], experience: '4-6 years', jobType: 'Full-time' },
        { _id: '4', title: 'UI/UX Designer', company: 'DesignStudio', location: 'Mumbai, Maharashtra', salary: '8-15 LPA', skillsRequired: ['Figma', 'UI Design', 'User Research'], experience: '2-5 years', jobType: 'Full-time' },
        { _id: '5', title: 'DevOps Engineer', company: 'CloudFirst', location: 'Chennai, Tamil Nadu', salary: '14-22 LPA', skillsRequired: ['AWS', 'Docker', 'Kubernetes'], experience: '3-6 years', jobType: 'Full-time' },
        { _id: '6', title: 'Mobile App Developer', company: 'AppVenture', location: 'Delhi NCR', salary: '10-18 LPA', skillsRequired: ['Flutter', 'React Native', 'iOS'], experience: '2-4 years', jobType: 'Full-time' }
      ]);
    } finally { 
      setLoading(false); 
    }
  };

  const handleSearch = (e) => { 
    e.preventDefault(); 
    navigate(`/jobs?search=${encodeURIComponent(searchTerm)}`); 
  };

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'Jobs', path: '/jobs' },
    { label: 'Companies', path: '/companies' },
    { label: 'About', path: '/about' },
    { label: 'Contact Us', path: '/contact' }
  ];

  const jobCategories = [
    { name: 'Technology', icon: <Code />, jobs: '2,500+', color: '#2563eb' },
    { name: 'Design', icon: <DesignServices />, jobs: '1,200+', color: '#7c3aed' },
    { name: 'Engineering', icon: <Engineering />, jobs: '1,800+', color: '#059669' },
    { name: 'Finance', icon: <AccountBalance />, jobs: '950+', color: '#dc2626' },
    { name: 'Healthcare', icon: <HealthAndSafety />, jobs: '1,100+', color: '#ea580c' },
    { name: 'Education', icon: <School />, jobs: '800+', color: '#7c2d12' }
  ];

  const featuredCompanies = [
    { name: 'Google', logo: 'G', industry: 'Technology', jobs: 150 },
    { name: 'Microsoft', logo: 'M', industry: 'Technology', jobs: 120 },
    { name: 'Amazon', logo: 'A', industry: 'E-Commerce', jobs: 200 },
    { name: 'Flipkart', logo: 'F', industry: 'E-Commerce', jobs: 80 },
    { name: 'Wipro', logo: 'W', industry: 'IT Services', jobs: 300 },
    { name: 'TCS', logo: 'T', industry: 'IT Services', jobs: 250 }
  ];

  const features = [
    { icon: <CheckCircle sx={{ fontSize: 40, color: '#10b981' }} />, title: 'Verified Companies', description: 'All companies are verified and trusted by thousands of job seekers worldwide.' },
    { icon: <Star sx={{ fontSize: 40, color: '#f59e0b' }} />, title: 'Smart Matching', description: 'Our AI-powered system matches you with jobs that fit your skills and preferences.' },
    { icon: <LocationOn sx={{ fontSize: 40, color: '#ef4444' }} />, title: 'Remote & On-site', description: 'Find opportunities both remotely and at company locations across the globe.' },
    { icon: <TrendingUp sx={{ fontSize: 40, color: '#8b5cf6' }} />, title: 'Career Growth', description: 'Access to premium jobs and career advancement opportunities.' }
  ];

  const stats = [
    { number: '10,000+', label: 'Active Jobs' },
    { number: '5,000+', label: 'Companies' },
    { number: '50,000+', label: 'Job Seekers' },
    { number: '95%', label: 'Success Rate' }
  ];

  const successStories = [
    {
      name: 'Sarah Johnson',
      role: 'Software Engineer',
      company: 'Google',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      quote: 'JobMatch helped me find my dream job at Google. The platform is intuitive and the matching algorithm is spot on!'
    },
    {
      name: 'Michael Chen',
      role: 'Product Manager',
      company: 'Microsoft',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
              quote: 'Within 2 weeks of joining JobMatch, I landed a senior position. The quality of opportunities is unmatched.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'UX Designer',
      company: 'Adobe',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      quote: 'The personalized recommendations and easy application process made my job search seamless and successful.'
    }
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
      {/* NAVBAR */}
      <AppBar position="sticky" sx={{ bgcolor: 'white', color: '#1a1a2e', boxShadow: 1 }}>
        <Container maxWidth="lg">
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => navigate('/')}>
              <Work sx={{ mr: 1, fontSize: 28, color: '#2563eb' }} />
              <Typography variant="h6" sx={{ fontWeight: 'bold', background: 'linear-gradient(135deg, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                JobMatch
              </Typography>
            </Box>

            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {menuItems.map((item) => (
                  <Button key={item.label} component={RouterLink} to={item.path} sx={{ color: '#1a1a2e', fontWeight: 500 }}>
                    {item.label}
                  </Button>
                ))}
                <Button variant="outlined" component={RouterLink} to="/login" sx={{ ml: 2, borderColor: '#2563eb', color: '#2563eb' }}>Login</Button>
                <Button variant="contained" component={RouterLink} to="/register" sx={{ bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}>Sign Up</Button>
              </Box>
            )}

            {isMobile && (
              <>
                <IconButton onClick={handleMenuOpen}><MenuIcon /></IconButton>
                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                  {menuItems.map((item) => (
                    <MenuItem key={item.label} component={RouterLink} to={item.path} onClick={handleMenuClose}>
                      {item.label}
                    </MenuItem>
                  ))}
                  <MenuItem component={RouterLink} to="/login" onClick={handleMenuClose}>Login</MenuItem>
                  <MenuItem component={RouterLink} to="/register" onClick={handleMenuClose}>Sign Up</MenuItem>
                </Menu>
              </>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* HERO SECTION */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #1e3a5f 0%, #2563eb 50%, #7c3aed 100%)',
        color: 'white',
        py: { xs: 8, md: 12 },
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Pattern */}
        <Box sx={{ 
          position: 'absolute', 
          top: 0, left: 0, right: 0, bottom: 0, 
          opacity: 0.1,
          backgroundImage: 'radial-gradient(circle at 25% 25%, white 1%, transparent 0%), radial-gradient(circle at 75% 75%, white 1%, transparent 0%)',
          backgroundSize: '60px 60px'
        }} />
        
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', fontSize: { xs: '2.5rem', md: '3.5rem' }, lineHeight: 1.2 }}>
                Find Your <span style={{ color: '#60a5fa' }}>Dream Job</span> Today
              </Typography>
              <Typography variant="h5" sx={{ mb: 4, opacity: 0.95, fontSize: { xs: '1.1rem', md: '1.3rem' }, fontWeight: 400 }}>
                Connect with top companies and advance your career with our comprehensive job portal
              </Typography>
              
              {/* Search Box */}
              <Paper component="form" onSubmit={handleSearch} sx={{ 
                p: 1.5, 
                display: 'flex', 
                gap: 1, 
                borderRadius: 3, 
                bgcolor: 'rgba(255,255,255,0.15)', 
                backdropFilter: 'blur(10px)', 
                border: '1px solid rgba(255,255,255,0.2)', 
                flexDirection: { xs: 'column', sm: 'row' },
                boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
              }}>
                <TextField 
                  fullWidth 
                  placeholder="Search jobs, companies, or keywords" 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{ 
                    startAdornment: (<InputAdornment position="start"><Search sx={{ color: 'rgba(255,255,255,0.7)' }} /></InputAdornment>), 
                    sx: { color: 'white', '& .MuiOutlinedInput-notchedOutline': { border: 'none' } } 
                  }}
                  sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { border: 'none' } } }} 
                />
                <Button 
                  type="submit" 
                  variant="contained" 
                  size="large" 
                  sx={{ 
                    px: 4, 
                    py: 1.5, 
                    bgcolor: '#60a5fa', 
                    color: '#1a1a2e', 
                    fontWeight: 'bold', 
                    '&:hover': { bgcolor: '#3b82f6' } 
                  }}
                >
                  Search Jobs
                </Button>
              </Paper>
              
              {/* Popular Searches */}
              <Box sx={{ mt: 3, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>Popular:</Typography>
                {['Software Engineer', 'Data Scientist', 'Web Developer', 'UI Designer'].map((tag) => (
                  <Chip 
                    key={tag} 
                    label={tag} 
                    size="small" 
                    component={RouterLink} 
                    to={`/jobs?search=${encodeURIComponent(tag)}`} 
                    clickable 
                    sx={{ 
                      bgcolor: 'rgba(255,255,255,0.15)', 
                      color: 'white', 
                      '&:hover': { bgcolor: 'rgba(255,255,255,0.25)' } 
                    }} 
                  />
                ))}
              </Box>
            </Grid>
            
            {/* Hero Image/Card */}
            <Grid item xs={12} md={5} sx={{ display: { xs: 'none', md: 'block' } }}>
              <Box sx={{ position: 'relative' }}>
                <Card sx={{ 
                  p: 3, 
                  bgcolor: 'rgba(255,255,255,0.1)', 
                  backdropFilter: 'blur(10px)', 
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: 4
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Avatar sx={{ bgcolor: '#60a5fa', width: 50, height: 50, fontSize: '1.2rem' }}>JD</Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>John Doe</Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>Software Developer</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Chip icon={<CheckCircle />} label="Profile Verified" size="small" sx={{ bgcolor: '#10b981', color: 'white' }} />
                    <Chip icon={<Star />} label="Resume Complete" size="small" sx={{ bgcolor: '#f59e0b', color: 'white' }} />
                  </Box>
                </Card>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* STATS SECTION */}
      <Box sx={{ bgcolor: '#2563eb', py: 4 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid item xs={6} sm={3} key={index}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'white' }}>{stat.number}</Typography>
                  <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>{stat.label}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* JOB CATEGORIES SECTION */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 5 }}>
            <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>
              Browse Jobs by Category
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Explore opportunities in your preferred industry
            </Typography>
          </Box>
          <Grid container spacing={3}>
            {jobCategories.map((category, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card 
                  component={RouterLink} 
                  to={`/jobs?category=${encodeURIComponent(category.name)}`} 
                  sx={{ 
                    height: '100%', 
                    textDecoration: 'none', 
                    transition: 'all 0.3s ease', 
                    cursor: 'pointer', 
                    borderRadius: 3,
                    '&:hover': { 
                      transform: 'translateY(-8px)', 
                      boxShadow: '0 12px 24px rgba(0,0,0,0.15)' 
                    } 
                  }}
                >
                  <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 3 }}>
                    <Box sx={{ 
                      p: 2, 
                      borderRadius: 2, 
                      bgcolor: `${category.color}15`,
                      color: category.color, 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center' 
                    }}>
                      {category.icon}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>
                        {category.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {category.jobs} Jobs
                      </Typography>
                    </Box>
                    <ArrowForward color="action" />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button variant="outlined" size="large" endIcon={<KeyboardArrowRight />} component={RouterLink} to="/jobs" sx={{ px: 4, borderColor: '#2563eb', color: '#2563eb' }}>
              View All Categories
            </Button>
          </Box>
        </Container>
      </Box>

      {/* FEATURED JOBS SECTION */}
      <Box sx={{ py: 8, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 5, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>
                Featured Jobs
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Discover latest opportunities from top companies
              </Typography>
            </Box>
            <Button 
              variant="contained" 
              endIcon={<ArrowForward />} 
              component={RouterLink} 
              to="/jobs" 
              sx={{ display: { xs: 'none', sm: 'flex' }, bgcolor: '#2563eb' }}
            >
              View All Jobs
            </Button>
          </Box>
          
{/*          
            <Box display="flex" justifyContent="center" py={8}>
              <CircularProgress />
            </Box> */}
             {/* <Grid container spacing={3}>
              {featuredJobs.map((job) => (
                <Grid item xs={14} sm={6} md={5} key={job._id}>
                  <Card sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    transition: 'all 0.3s ease', 
                    borderRadius: 3,
                    '&:hover': { 
                      transform: 'translateY(-4px)', 
                      boxShadow: '0 8px 16px rgba(0,0,0,0.1)' 
                    } 
                  }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar sx={{ bgcolor: '#2563eb', mr: 2, width: 45, height: 45 }}>
                          {(job.company || 'J').charAt(0)}
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1rem', color: '#1a1a2e' }}>
                            {job.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {job.company}
                          </Typography>
                        </Box>
                        {job.isPremium && <Chip icon={<Star />} label="Premium" size="small" color="warning" />}
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 0.5 }}>
                        <LocationOn sx={{ fontSize: 18, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {job.location}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 0.5 }}>
                        <AttachMoney sx={{ fontSize: 18, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {job.salary}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 0.5 }}>
                        <Work sx={{ fontSize: 18, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {job.experience}
                        </Typography>
                      </Box>
                      
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                        {job.skillsRequired?.slice(0, 3).map((skill) => (
                          <Chip key={skill} label={skill} size="small" variant="outlined" sx={{ fontSize: '0.75rem' }} />
                        ))}
                      </Box>
                    </CardContent>
                    <Box sx={{ p: 2, pt: 0 }}>
                      <Button 
                        fullWidth 
                        variant="contained" 
                        component={RouterLink} 
                        to={`/jobs?search=${encodeURIComponent(job.title)}`} 
                        endIcon={<ArrowForward />}
                        sx={{ bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}
                      >
                        View Details
                      </Button>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
           */}
          
          <Box sx={{ textAlign: 'center', mt: 4, display: { sm: 'none' } }}>
            <Button 
              variant="contained" 
              size="large" 
              endIcon={<ArrowForward />} 
              component={RouterLink} 
              to="/jobs"
              sx={{ bgcolor: '#2563eb' }}
            >
              View All Jobs
            </Button>
          </Box>
        </Container>
      </Box>

      {/* TOP COMPANIES SECTION */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 5 }}>
            <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>
              Top Hiring Companies
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Work with industry leaders and grow your career
            </Typography>
          </Box>
          <Grid container spacing={3}>
            {featuredCompanies.map((company, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card sx={{ 
                  height: '100%', 
                  transition: 'all 0.3s ease', 
                  cursor: 'pointer', 
                  borderRadius: 3,
                  '&:hover': { 
                    transform: 'translateY(-4px)', 
                    boxShadow: '0 8px 16px rgba(0,0,0,0.1)' 
                  } 
                }}>
                  <CardContent sx={{ textAlign: 'center', p: 4 }}>
                    <Avatar sx={{ 
                      width: 70, 
                      height: 70, 
                      mx: 'auto', 
                      mb: 2, 
                      bgcolor: `hsl(${index * 60}, 70%, 50%)`, 
                      fontSize: '1.5rem', 
                      fontWeight: 'bold' 
                    }}>
                      {company.logo}
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, color: '#1a1a2e' }}>
                      {company.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {company.industry}
                    </Typography>
                    <Chip 
                      label={`${company.jobs} open positions`} 
                      size="small" 
                      sx={{ bgcolor: '#2563eb', color: 'white' }} 
                    />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button 
              variant="contained" 
              size="large" 
              component={RouterLink} 
              to="/companies" 
              sx={{ px: 4, bgcolor: '#2563eb' }}
            >
              View All Companies
            </Button>
          </Box>
        </Container>
      </Box>

      {/* WHY CHOOSE US SECTION */}
      <Box sx={{ py: 8, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" align="center" gutterBottom sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>
            Why Choose Our Platform?
          </Typography>
          <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 6 }}>
            Discover the features that make us the preferred choice for job seekers and employers
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card elevation={0} sx={{ 
                  height: '100%', 
                  bgcolor: 'transparent',
                  '&:hover': { transform: 'translateY(-4px)', transition: '0.3s' } 
                }}>
                  <CardContent sx={{ textAlign: 'center', p: 4 }}>
                    <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* SUCCESS STORIES SECTION */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" align="center" gutterBottom sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>
            Success Stories
          </Typography>
          <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 6 }}>
            Hear from professionals who found their dream jobs
          </Typography>

          <Grid container spacing={4}>
            {successStories.map((story, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper elevation={2} sx={{ p: 4, borderRadius: 3, height: '100%' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Avatar 
                      src={story.image} 
                      sx={{ width: 60, height: 60, mr: 2 }} 
                    />
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>
                        {story.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {story.role} at {story.company}
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body1" sx={{ fontStyle: 'italic', color: '#4b5563' }}>
                    "{story.quote}"
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA SECTION */}
      <Box sx={{ 
        bgcolor: 'linear-gradient(135deg, #1e3a5f 0%, #2563eb 50%, #7c3aed 100%)',
        background: 'linear-gradient(135deg, #1e3a5f 0%, #2563eb 50%, #7c3aed 100%)',
        py: 10, 
        textAlign: 'center', 
        color: 'white' 
      }}>
        <Container maxWidth="md">
          <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
            Ready to Take the Next Step?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Join thousands of professionals who have found their dream jobs through our platform
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button 
              variant="contained" 
              size="large" 
              component={RouterLink} 
              to="/register" 
              sx={{ 
                px: 4, 
                py: 1.5, 
                bgcolor: 'white', 
                color: '#2563eb', 
                fontWeight: 'bold', 
                '&:hover': { bgcolor: 'grey.100' } 
              }}
            >
              Create Your Account
            </Button>
            <Button 
              variant="outlined" 
              size="large" 
              component={RouterLink} 
              to="/jobs" 
              sx={{ 
                px: 4, 
                py: 1.5, 
                borderColor: 'white', 
                color: 'white', 
                '&:hover': { borderColor: 'grey.300', bgcolor: 'rgba(255,255,255,0.1)' } 
              }}
            >
              Browse Jobs
            </Button>
          </Box>
        </Container>
      </Box>

      {/* FOOTER */}
      <Box sx={{ bgcolor: '#1a1a2e', py: 6, textAlign: 'center', color: 'white' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                <Work sx={{ mr: 1 }} />
                <Typography variant="h6" fontWeight="bold">JobMatch</Typography>
              </Box>
              <Typography sx={{ opacity: 0.8 }}>
                Connecting talent with opportunity. Find your dream job or hire the best candidates.
              </Typography>
            </Grid>

            <Grid item xs={12} md={4}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>Quick Links</Typography>
              {menuItems.map((item) => (
                <Button 
                  key={item.label} 
                  component={RouterLink} 
                  to={item.path} 
                  sx={{ color: 'white', display: 'block' }}
                >
                  {item.label}
                </Button>
              ))}
            </Grid>

            <Grid item xs={12} md={4}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>Contact</Typography>
              <Typography sx={{ opacity: 0.8 }}>support@jobmatch.com</Typography>
              <Typography sx={{ opacity: 0.8 }}>+1 555 123 4567</Typography>
              <Typography sx={{ opacity: 0.8 }}>Career City, World</Typography>
            </Grid>
          </Grid>

          <Box sx={{ borderTop: 1, borderColor: 'grey.700', mt: 4, pt: 2, textAlign: 'center' }}>
            <Typography sx={{ opacity: 0.6 }}>©2026 JobMatch</Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;

