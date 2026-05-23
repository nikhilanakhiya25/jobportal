import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Box,
  Button,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  LinearProgress,
  Tooltip,
  IconButton,
  Tab,
  Tabs,
  Slider
} from '@mui/material';
import {
  People,
  CheckCircle,
  Cancel,
  Schedule,
  Star,
  Download,
  Assessment,
  Email,
  Search as SearchIcon,
  Person,
  Work,
  Description,
  Phone,
  LocationOn,
  CalendarMonth,
  Business,
  Score
} from '@mui/icons-material';
import axios from 'axios';

const RecruiterApplicants = () => {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [statusNotes, setStatusNotes] = useState('');
  const [bulkActionOpen, setBulkActionOpen] = useState(false);
  const [selectedApplicants, setSelectedApplicants] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchName, setSearchName] = useState('');
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [applicantProfile, setApplicantProfile] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [scoreDialogOpen, setScoreDialogOpen] = useState(false);
  const [recruiterScore, setRecruiterScore] = useState(50);
  const [recruiterNotes, setRecruiterNotes] = useState('');
  const [scoringAppId, setScoringAppId] = useState(null);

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
      if (response.data.length > 0) {
        setSelectedJob(response.data[0]);
        fetchApplicants(response.data[0]._id);
      }
    } catch (err) {
      setError('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  const fetchApplicants = async (jobId, search = '') => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get(`http://localhost:5000/api/recruiter/jobs/${jobId}/applicants?search=${search}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setApplicants(response.data.applicants);
      setSelectedJob(response.data.job);
    } catch (err) {
      setError('Failed to load applicants');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (selectedJob) {
      fetchApplicants(selectedJob._id, searchName);
    }
  };

  const handleStatusUpdate = async () => {
    try {
      const token = localStorage.getItem('token');
      // Use endpoint with URL parameter for application ID
      await axios.put(
        `http://localhost:5000/api/recruiter/applicants/${selectedApplicant?._id}/status`,
        { 
          status: newStatus, 
          notes: statusNotes
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setApplicants(applicants.map(app => 
        app._id === selectedApplicant._id 
          ? { ...app, status: newStatus }
          : app
      ));

      setStatusDialogOpen(false);
      setSelectedApplicant(null);
      setNewStatus('');
      setStatusNotes('');
    } catch (err) {
      setError('Failed to update status');
    }
  };

  const handleViewProfile = (applicant) => {
    setApplicantProfile(applicant);
    setProfileDialogOpen(true);
    setTabValue(0);
  };

  const handleBulkStatusUpdate = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:5000/api/recruiter/bulk-update-status',
        { 
          applicationIds: selectedApplicants, 
          status: newStatus,
          notes: statusNotes 
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setApplicants(applicants.map(app => 
        selectedApplicants.includes(app._id)
          ? { ...app, status: newStatus }
          : app
      ));

      setBulkActionOpen(false);
      setSelectedApplicants([]);
      setNewStatus('');
      setStatusNotes('');
    } catch (err) {
      setError('Failed to update statuses');
    }
  };

  const getMatchScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'error';
  };

const getStatusColor = (status) => {
    switch (status) {
      case 'shortlisted': return 'success';
      case 'rejected': return 'error';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  const handleOpenScoreDialog = (applicant) => {
    setScoringAppId(applicant._id);
    setRecruiterScore(applicant.recruiterScore || 50);
    setRecruiterNotes(applicant.recruiterNotes || '');
    setScoreDialogOpen(true);
  };

const handleScoreApplicant = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:5000/api/recruiter/applicants/${scoringAppId}/score`,
        { 
          recruiterScore, 
          recruiterNotes
        },
        { headers: { Authorization: `Bearer ${token}` }}
      );

      // Update the local state with new score
      setApplicants(applicants.map(app => 
        app._id === scoringAppId 
          ? { ...app, recruiterScore, recruiterNotes }
          : app
      ));

      setScoreDialogOpen(false);
      setScoringAppId(null);
      setRecruiterScore(50);
      setRecruiterNotes('');
    } catch (err) {
      setError('Failed to update score');
    }
  };

  const getRecruiterScoreColor = (score) => {
    if (score === null || score === undefined) return '#e2e8f0';
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const filteredApplicants = filterStatus === 'all'
    ? applicants 
    : applicants.filter(app => app.status === filterStatus);

  if (loading && jobs.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#0f172a' }}>
        <People sx={{ verticalAlign: 'middle', mr: 1, color: '#3b82f6' }} />
        Manage Applicants
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>Select Job</Typography>
              {jobs.map((job) => (
                <Button
                  key={job._id}
                  fullWidth
                  variant={selectedJob?._id === job._id ? 'contained' : 'outlined'}
                  onClick={() => fetchApplicants(job._id)}
                  sx={{ mb: 1, justifyContent: 'flex-start', borderRadius: 2 }}
                >
                  <Box textAlign="left">
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>{job.title}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {job.analytics?.totalApplicants || 0} applicants
                    </Typography>
                  </Box>
                </Button>
              ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={9}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                {selectedJob ? `Applicants for: ${selectedJob.title}` : 'Select a job to view applicants'}
              </Typography>
              
              <Box display="flex" gap={2} mb={3} flexWrap="wrap">
                <TextField
                  size="small"
                  placeholder="Search by applicant name..."
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  sx={{ flexGrow: 1, minWidth: 200 }}
                />
                <Button variant="contained" onClick={handleSearch} startIcon={<SearchIcon />} sx={{ bgcolor: '#3b82f6' }}>
                  Search
                </Button>
                <FormControl size="small" sx={{ minWidth: 130 }}>
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    label="Status"
                  >
                    <MenuItem value="all">All</MenuItem>
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="shortlisted">Shortlisted</MenuItem>
                    <MenuItem value="rejected">Rejected</MenuItem>
                  </Select>
                </FormControl>
                
                {selectedApplicants.length > 0 && (
                  <Button variant="contained" color="primary" onClick={() => setBulkActionOpen(true)}>
                    Bulk Action ({selectedApplicants.length})
                  </Button>
                )}
              </Box>

              {filteredApplicants.length > 0 ? (
                <Grid container spacing={2}>
                  {filteredApplicants.map((applicant) => (
                    <Grid item xs={12} key={applicant._id}>
                      <Card variant="outlined" sx={{ borderRadius: 2, '&:hover': { boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }, transition: 'all 0.2s' }}>
                        <CardContent sx={{ py: 2 }}>
                          <Grid container spacing={2} alignItems="center">
                            <Grid item xs={12} sm={3}>
                              <Box display="flex" alignItems="center" gap={2}>
                                <Avatar sx={{ bgcolor: '#3b82f6', width: 56, height: 56, fontSize: '1.5rem' }}>
                                  {applicant.user?.name?.charAt(0) || 'A'}
                                </Avatar>
                                <Box>
                                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold', cursor: 'pointer', '&:hover': { color: '#3b82f6' } }} onClick={() => handleViewProfile(applicant)}>
                                    {applicant.user?.name}
                                  </Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    {applicant.user?.email}
                                  </Typography>
                                  {applicant.user?.phone && (
                                    <Typography variant="caption" color="text.secondary" display="flex" alignItems="center" gap={0.5}>
                                      <Phone sx={{ fontSize: 12 }} /> {applicant.user.phone}
                                    </Typography>
                                  )}
                                </Box>
                              </Box>
                            </Grid>
                            
                            <Grid item xs={6} sm={2}>
                              <Typography variant="caption" color="text.secondary">Match Score</Typography>
                              <Box display="flex" alignItems="center" gap={1}>
                                <LinearProgress
                                  variant="determinate"
                                  value={applicant.matchScore?.percentage || 0}
                                  sx={{ flexGrow: 1, height: 8, borderRadius: 4, bgcolor: '#e2e8f0', '& .MuiLinearProgress-bar': { bgcolor: applicant.matchScore?.percentage >= 80 ? '#10b981' : applicant.matchScore?.percentage >= 60 ? '#f59e0b' : '#ef4444' } }}
                                />
                                <Typography variant="body2" fontWeight="bold">
                                  {applicant.matchScore?.percentage || 0}%
                                </Typography>
                              </Box>
                            </Grid>
                            
                            <Grid item xs={6} sm={3}>
                              <Typography variant="caption" color="text.secondary">Skills</Typography>
                              <Box display="flex" flexWrap="wrap" gap={0.5} mt={0.5}>
                                {applicant.user?.skills?.slice(0, 4).map((skill, idx) => (
                                  <Chip key={idx} label={skill} size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 22 }} color={applicant.matchScore?.matchedSkills?.includes(skill) ? 'success' : 'default'} />
                                ))}
                                {applicant.user?.skills?.length > 4 && (
                                  <Chip label={`+${applicant.user.skills.length - 4}`} size="small" sx={{ fontSize: '0.7rem', height: 22 }} />
                                )}
                              </Box>
                            </Grid>
                            
                            <Grid item xs={6} sm={2}>
                              <Typography variant="caption" color="text.secondary">Applied Date</Typography>
                              <Typography variant="body2">
                                {applicant.createdAt ? new Date(applicant.createdAt).toLocaleDateString() : 'N/A'}
                              </Typography>
                            </Grid>
                            
                            <Grid item xs={6} sm={2}>
                              <Box display="flex" flexDirection="column" alignItems="flex-end" gap={1}>
                                <Chip label={applicant.status} color={getStatusColor(applicant.status)} sx={{ fontWeight: 600 }} />
                                <Box display="flex" gap={0.5}>
                                  <Tooltip title="View Full Profile">
                                    <IconButton size="small" onClick={() => handleViewProfile(applicant)}>
                                      <Person fontSize="small" />
                                    </IconButton>
                                  </Tooltip>
<Tooltip title="Update Status">
                                    <IconButton size="small" onClick={() => { setSelectedApplicant(applicant); setNewStatus(applicant.status); setStatusDialogOpen(true); }}>
                                      <Assessment fontSize="small" />
                                    </IconButton>
                                  </Tooltip>
                                  <Tooltip title="Score Applicant">
                                    <IconButton size="small" onClick={() => handleOpenScoreDialog(applicant)}>
                                      <Score fontSize="small" />
                                    </IconButton>
                                  </Tooltip>
                                  {applicant.user?.resumeUrl && (
                                    <Tooltip title="Download Resume">
                                      <IconButton size="small" href={`http://localhost:5000/${applicant.user.resumeUrl}`} target="_blank">
                                        <Download fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                  )}
                                  <Tooltip title="Select for Bulk Action">
                                    <IconButton size="small">
                                      <input type="checkbox" checked={selectedApplicants.includes(applicant._id)} onChange={(e) => { if (e.target.checked) { setSelectedApplicants([...selectedApplicants, applicant._id]); } else { setSelectedApplicants(selectedApplicants.filter(id => id !== applicant._id)); } }} style={{ width: 18, height: 18, cursor: 'pointer' }} />
                                    </IconButton>
                                  </Tooltip>
                                </Box>
                              </Box>
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
                  {selectedJob ? 'No applicants found for this job.' : 'Select a job to view applicants.'}
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={profileDialogOpen} onClose={() => setProfileDialogOpen(false)} maxWidth="md" fullWidth>
        {applicantProfile && (
          <>
            <DialogTitle sx={{ pb: 1 }}>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#3b82f6', width: 64, height: 64, fontSize: '1.8rem' }}>
                  {applicantProfile.user?.name?.charAt(0) || 'A'}
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{applicantProfile.user?.name}</Typography>
                  <Box display="flex" gap={2} flexWrap="wrap">
                    <Typography variant="body2" color="text.secondary" display="flex" alignItems="center" gap={0.5}>
                      <Email sx={{ fontSize: 14 }} /> {applicantProfile.user?.email}
                    </Typography>
                    {applicantProfile.user?.phone && (
                      <Typography variant="body2" color="text.secondary" display="flex" alignItems="center" gap={0.5}>
                        <Phone sx={{ fontSize: 14 }} /> {applicantProfile.user?.phone}
                      </Typography>
                    )}
                    {applicantProfile.user?.location && (
                      <Typography variant="body2" color="text.secondary" display="flex" alignItems="center" gap={0.5}>
                        <LocationOn sx={{ fontSize: 14 }} /> {applicantProfile.user?.location}
                      </Typography>
                    )}
                  </Box>
                </Box>
              </Box>
            </DialogTitle>
            
            <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
              <Tab label="Profile" icon={<Person />} iconPosition="start" />
              <Tab label="Resume" icon={<Description />} iconPosition="start" />
              <Tab label="Skills" icon={<Work />} iconPosition="start" />
            </Tabs>
            
            <DialogContent>
              {tabValue === 0 && (
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Basic Information</Typography>
                    <List dense>
                      <ListItem>
                        <ListItemAvatar><Avatar sx={{ bgcolor: '#3b82f6' }}><Person /></Avatar></ListItemAvatar>
                        <ListItemText primary="Full Name" secondary={applicantProfile.user?.name} />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar><Avatar sx={{ bgcolor: '#8b5cf6' }}><Email /></Avatar></ListItemAvatar>
                        <ListItemText primary="Email" secondary={applicantProfile.user?.email} />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar><Avatar sx={{ bgcolor: '#10b981' }}><Phone /></Avatar></ListItemAvatar>
                        <ListItemText primary="Phone" secondary={applicantProfile.user?.phone || 'Not provided'} />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar><Avatar sx={{ bgcolor: '#f59e0b' }}><LocationOn /></Avatar></ListItemAvatar>
                        <ListItemText primary="Location" secondary={applicantProfile.user?.location || 'Not provided'} />
                      </ListItem>
                    </List>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Application Details</Typography>
                    <List dense>
                      <ListItem>
                        <ListItemAvatar><Avatar sx={{ bgcolor: '#3b82f6' }}><Work /></Avatar></ListItemAvatar>
                        <ListItemText primary="Applied For" secondary={applicantProfile.job?.title} />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar><Avatar sx={{ bgcolor: '#8b5cf6' }}><Business /></Avatar></ListItemAvatar>
                        <ListItemText primary="Company" secondary={applicantProfile.job?.company?.name} />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar><Avatar sx={{ bgcolor: '#10b981' }}><CalendarMonth /></Avatar></ListItemAvatar>
                        <ListItemText primary="Applied Date" secondary={applicantProfile.createdAt ? new Date(applicantProfile.createdAt).toLocaleDateString() : 'N/A'} />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar><Avatar sx={{ bgcolor: '#f59e0b' }}><Star /></Avatar></ListItemAvatar>
                        <ListItemText primary="Match Score" secondary={`${applicantProfile.matchScore?.percentage || 0}%`} />
                      </ListItem>
                    </List>
                  </Grid>
                  
                  {applicantProfile.user?.summary && (
                    <Grid item xs={12}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>Summary</Typography>
                      <Typography variant="body2" color="text.secondary">{applicantProfile.user.summary}</Typography>
                    </Grid>
                  )}
                </Grid>
              )}
              
              {tabValue === 1 && (
                <Box>
                  {applicantProfile.user?.resumeUrl ? (
                    <Box>
                      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Resume</Typography>
                        <Button variant="contained" startIcon={<Download />} href={applicantProfile.user.resumeUrl} target="_blank" sx={{ bgcolor: '#3b82f6' }}>
                          Download Resume
                        </Button>
                      </Box>
                      <iframe src={applicantProfile.user.resumeUrl} style={{ width: '100%', height: '500px', border: '1px solid #e2e8f0', borderRadius: 8 }} title="Resume Preview" />
                    </Box>
                  ) : (
                    <Box display="flex" flexDirection="column" alignItems="center" py={4}>
                      <Description sx={{ fontSize: 60, color: '#94a3b8', mb: 2 }} />
                      <Typography variant="h6" color="text.secondary">No Resume Available</Typography>
                    </Box>
                  )}
                </Box>
              )}
              
              {tabValue === 2 && (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Skills</Typography>
                  <Box display="flex" flexWrap="wrap" gap={1} mb={3}>
                    {applicantProfile.user?.skills?.map((skill, idx) => (
                      <Chip key={idx} label={skill} color={applicantProfile.matchScore?.matchedSkills?.includes(skill) ? 'success' : 'default'} variant={applicantProfile.matchScore?.matchedSkills?.includes(skill) ? 'filled' : 'outlined'} sx={{ fontSize: '0.9rem', py: 2 }} />
                    ))}
                  </Box>
                  
                  {applicantProfile.matchScore?.matchedSkills?.length > 0 && (
                    <>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, color: '#10b981' }}>Matched Skills</Typography>
                      <Box display="flex" flexWrap="wrap" gap={1} mb={3}>
                        {applicantProfile.matchScore.matchedSkills.map((skill, idx) => (
                          <Chip key={idx} label={skill} color="success" icon={<CheckCircle />} />
                        ))}
                      </Box>
                    </>
                  )}
                  
                  {applicantProfile.skillGap?.length > 0 && (
                    <>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, color: '#ef4444' }}>Missing Skills</Typography>
                      <Box display="flex" flexWrap="wrap" gap={1}>
                        {applicantProfile.skillGap.map((skill, idx) => (
                          <Chip key={idx} label={skill} color="error" variant="outlined" />
                        ))}
                      </Box>
                    </>
                  )}
                </Box>
              )}
            </DialogContent>
            
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setProfileDialogOpen(false)}>Close</Button>
              <Button variant="contained" startIcon={<Assessment />} onClick={() => { setSelectedApplicant(applicantProfile); setNewStatus(applicantProfile.status); setStatusDialogOpen(true); setProfileDialogOpen(false); }} sx={{ bgcolor: '#3b82f6' }}>
                Update Status
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      <Dialog open={statusDialogOpen} onClose={() => setStatusDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Update Application Status</DialogTitle>
        <DialogContent>
          <Typography gutterBottom>Applicant: {selectedApplicant?.user?.name}</Typography>
          
          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>Status</InputLabel>
            <Select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} label="Status">
              <MenuItem value="pending"><Schedule sx={{ mr: 1, color: '#f59e0b' }} /> Pending</MenuItem>
              <MenuItem value="shortlisted"><CheckCircle sx={{ mr: 1, color: '#10b981' }} /> Shortlisted</MenuItem>
              <MenuItem value="rejected"><Cancel sx={{ mr: 1, color: '#ef4444' }} /> Rejected</MenuItem>
            </Select>
          </FormControl>
          
          <TextField fullWidth multiline rows={3} label="Notes (optional)" value={statusNotes} onChange={(e) => setStatusNotes(e.target.value)} sx={{ mt: 2 }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setStatusDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleStatusUpdate} variant="contained" sx={{ bgcolor: '#3b82f6' }}>Update Status</Button>
        </DialogActions>
      </Dialog>

<Dialog open={bulkActionOpen} onClose={() => setBulkActionOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Bulk Status Update</DialogTitle>
        <DialogContent>
          <Typography gutterBottom>Update status for {selectedApplicants.length} selected applicants</Typography>
          
          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>New Status</InputLabel>
            <Select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} label="New Status">
              <MenuItem value="shortlisted">Shortlisted</MenuItem>
              <MenuItem value="rejected">Rejected</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
            </Select>
          </FormControl>
          
          <TextField fullWidth multiline rows={3} label="Notes (optional)" value={statusNotes} onChange={(e) => setStatusNotes(e.target.value)} sx={{ mt: 2 }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBulkActionOpen(false)}>Cancel</Button>
          <Button onClick={handleBulkStatusUpdate} variant="contained" color="primary">Update All</Button>
        </DialogActions>
      </Dialog>

      {/* Score Dialog */}
      <Dialog open={scoreDialogOpen} onClose={() => setScoreDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Score Applicant</DialogTitle>
        <DialogContent>
          <Typography gutterBottom>Rate this applicant (0-100)</Typography>
          
          <Box sx={{ px: 2, mt: 2 }}>
            <Slider
              value={recruiterScore}
              onChange={(e, value) => setRecruiterScore(value)}
              valueLabelDisplay="auto"
              valueLabelFormat={(value) => `${value}%`}
              marks={[
                { value: 0, label: '0' },
                { value: 50, label: '50' },
                { value: 100, label: '100' }
              ]}
              sx={{ 
                color: recruiterScore >= 80 ? '#10b981' : recruiterScore >= 60 ? '#f59e0b' : '#ef4444'
              }}
            />
          </Box>
          
          <Box display="flex" justifyContent="space-between" my={1}>
            <Typography variant="body2" color="error">Poor</Typography>
            <Typography variant="body2" color="warning">Average</Typography>
            <Typography variant="body2" color="success">Excellent</Typography>
          </Box>
          
          <TextField 
            fullWidth 
            multiline 
            rows={3} 
            label="Notes (optional)" 
            value={recruiterNotes} 
            onChange={(e) => setRecruiterNotes(e.target.value)} 
            sx={{ mt: 3 }}
            placeholder="Add your evaluation notes here..."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setScoreDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleScoreApplicant} variant="contained" sx={{ bgcolor: '#3b82f6' }}>Save Score</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default RecruiterApplicants;
