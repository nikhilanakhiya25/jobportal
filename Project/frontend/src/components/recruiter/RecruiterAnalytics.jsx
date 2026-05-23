import React, { useState, useEffect } from 'react';
import {
  Container, Typography, Grid, Card, CardContent, Box, CircularProgress, Alert, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, 
  LinearProgress, Tabs, Tab, FormControl, InputLabel, Select, MenuItem
} from '@mui/material';
import {
  TrendingUp, People, Work, CheckCircle, Cancel, Assessment as AssessmentIcon
} from '@mui/icons-material';
import Chip from '@mui/material/Chip';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import axios from 'axios';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#FF6B6B', '#4ECDC4', '#45B7D1'];

const RecruiterAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('30');

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

      const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/recruiter/analytics', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAnalytics(response.data);
    } catch (err) {
      setError('Failed to load analytics data');
      console.error('Error fetching analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container>
        <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>
      </Container>
    );
  }

  const overview = analytics?.overview || {};

  const getTotalApplications = () => overview.totalApplications || 0;
  const getConversionRate = () => parseFloat(overview.conversionRate) || 0;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" gutterBottom>
            <TrendingUp sx={{ verticalAlign: 'middle', mr: 1 }} />
            Recruitment Analytics
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Insights into your hiring performance and skill requirements
          </Typography>
        </Box>
        <FormControl sx={{ minWidth: 120 }} size="small">
          <InputLabel>Time Range</InputLabel>
          <Select value={timeRange} label="Time Range" onChange={(e) => setTimeRange(e.target.value)}>
            <MenuItem value="7">7 Days</MenuItem>
            <MenuItem value="30">30 Days</MenuItem>
            <MenuItem value="90">90 Days</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)} sx={{ mb: 3 }}>
        <Tab label="Overview" icon={<AssessmentIcon />} />
        <Tab label="Skills Gap" icon={<Work sx={{ fontSize: 20 }} />} />
        <Tab label="Applicant Status" icon={<People sx={{ fontSize: 20 }} />} />
        <Tab label="Job Performance" icon={<TrendingUp sx={{ fontSize: 20 }} />} />
      </Tabs>

      {/* OVERVIEW TAB */}
      {activeTab === 0 && (
        <Grid container spacing={3}>
          {/* Summary Cards */}
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center">
                  <Work sx={{ mr: 2, color: 'primary.main', fontSize: 32 }} />
                  <Box>
                    <Typography color="textSecondary" variant="overline">Total Jobs</Typography>
                    <Typography variant="h4">{overview.totalJobs || 0}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center">
                  <People sx={{ mr: 2, color: 'info.main', fontSize: 32 }} />
                  <Box>
                    <Typography color="textSecondary" variant="overline">Total Applicants</Typography>
                    <Typography variant="h4">{getTotalApplications()}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center">
                  <CheckCircle sx={{ mr: 2, color: 'success.main', fontSize: 32 }} />
                  <Box>
                    <Typography color="textSecondary" variant="overline">Shortlisted</Typography>
                    <Typography variant="h4">{overview.shortlisted || 0}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center">
                  <Cancel sx={{ mr: 2, color: 'error.main', fontSize: 32 }} />
                  <Box>
                    <Typography color="textSecondary" variant="overline">Rejected</Typography>
                    <Typography variant="h4">{overview.rejected || 0}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Conversion Rate */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Conversion Rate</Typography>
                <Box display="flex" alignItems="center">
                  <Box flexGrow={1} mr={2}>
                    <LinearProgress variant="determinate" value={getConversionRate()} sx={{ height: 12, borderRadius: 6 }} />
                  </Box>
                  <Typography variant="h5" color="success.main">
                    {getConversionRate().toFixed(1)}%
                  </Typography>
                </Box>
                <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                  Shortlisted applicants / Total applicants
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Job Trends */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Application Trends</Typography>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={analytics?.trends || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="applications" stroke="#8884d8" name="Applications" />
                    <Line type="monotone" dataKey="shortlisted" stroke="#82ca9d" name="Shortlisted" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* SKILLS GAP TAB */}
      {activeTab === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Skills Gap Analysis - Your Jobs
                </Typography>
                <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                  Demand (your job reqs) vs Supply (applicant skills)
                </Typography>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={analytics?.skillGap || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="skill" angle={-45} height={80} fontSize={11} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="demand" fill="#FF6B6B" name="Demand (Your Jobs)" />
                    <Bar dataKey="supply" fill="#4ECDC4" name="Applicant Supply" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* APPLICANT STATUS TAB */}
      {activeTab === 2 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Applicant Status Distribution</Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={analytics?.statusDistribution || []} cx="50%" cy="50%" outerRadius={80} dataKey="count" nameKey="status">
                      {analytics?.statusDistribution?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Top Applicant Skills</Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={analytics?.topApplicantSkills || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="skill" angle={-45} height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* JOB PERFORMANCE TAB */}
      {activeTab === 3 && (
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Job Performance Details</Typography>
              {analytics?.jobPerformance?.length > 0 ? (
                <TableContainer component={Paper}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Job Title</TableCell>
                        <TableCell align="right">Applicants</TableCell>
                        <TableCell align="right">Shortlisted</TableCell>
                        <TableCell align="right">Conversion</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {analytics.jobPerformance.slice(0, 10).map((job) => {
                        const rate = job.totalApplicants > 0 ? ((job.shortlisted / job.totalApplicants) * 100).toFixed(1) : 0;
                        return (
                          <TableRow key={job.jobId}>
                            <TableCell>{job.title}</TableCell>
                            <TableCell align="right">{job.totalApplicants}</TableCell>
                            <TableCell align="right">
                              <Typography color="success.main">{job.shortlisted}</Typography>
                            </TableCell>
                            <TableCell align="right">
                              <Chip label={rate + '%'} color="success" size="small" />
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Alert severity="info">Post jobs to see performance analytics</Alert>
              )}
            </CardContent>
          </Card>
        </Grid>
      )}
    </Container>
  );
};

export default RecruiterAnalytics;
