import React, { useState, useEffect, useContext } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  TextField,
  Button,
  Grid,
  Alert,
  Chip,
  Avatar,
  Divider,
  CircularProgress,
  Card,
  CardContent,
  Autocomplete
} from '@mui/material';
import { Person, Save } from '@mui/icons-material';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const SKILL_OPTIONS = [
  'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'C++', 'C#', 'PHP',
  'HTML', 'CSS', 'SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'AWS', 'Docker',
  'Kubernetes', 'Git', 'Agile', 'Scrum', 'TypeScript', 'Angular', 'Vue.js',
  'Express', 'Django', 'Flask', 'Spring', 'Ruby on Rails', '.NET', 'React Native',
  'Flutter', 'iOS Development', 'Android Development', 'Machine Learning',
  'Data Science', 'Big Data', 'DevOps', 'CI/CD', 'Linux', 'REST API',
  'GraphQL', 'Microservices', 'Redis', 'Elasticsearch', 'Firebase'
];

const UserProfile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
    experience: '',
    education: '',
    skills: [],
    resume: null
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const getAuthConfig = () => {
    const token = localStorage.getItem('token');
    return { 
      headers: { 
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      } 
    };
  };

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile({
        ...response.data,
        skills: response.data.skills || [],
        resume: response.data.resume || null
      });
    } catch (err) {
      setError('Failed to load profile data');
      console.error('Error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSkillsChange = (event, newValue) => {
    setProfile(prev => ({
      ...prev,
      skills: newValue
    }));
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setProfile(prev => ({
        ...prev,
        resume: file
      }));
    } else {
      alert('Please upload a PDF file only.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const formData = new FormData();

      // Append all fields
      formData.append('name', profile.name || '');
      formData.append('email', profile.email || '');
      formData.append('phone', profile.phone || '');
      formData.append('location', profile.location || '');
      formData.append('bio', profile.bio || '');
      formData.append('experience', profile.experience || '');
      formData.append('education', profile.education || '');
      formData.append('skills', JSON.stringify(profile.skills || []));

      // Append resume if it's a file
      if (profile.resume instanceof File) {
        formData.append('resume', profile.resume);
      }

      const token = localStorage.getItem('token');
      const response = await axios.put('http://localhost:5000/api/auth/profile', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      // Update local storage and context
      localStorage.setItem('user', JSON.stringify(response.data));
      updateUser(response.data);
      setSuccess('Profile updated successfully!');
      
      // Refresh profile data
      fetchProfile();
    } catch (err) {
      console.error('Error updating profile:', err);
      setError(err.response?.data?.message || 'Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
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
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4, fontWeight: 'bold', color: '#1e1b4b' }}>
        My Profile
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <Avatar
                sx={{ width: 100, height: 100, mx: 'auto', mb: 2, bgcolor: '#dc2626', fontSize: '2.5rem' }}
              >
                {profile.name?.charAt(0)?.toUpperCase() || <Person />}
              </Avatar>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                {profile.name || 'Your Name'}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {user?.role === 'jobseeker' ? 'Job Seeker' : user?.role === 'recruiter' ? 'Recruiter' : 'User'}
              </Typography>
              {profile.skills && profile.skills.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                    Skills
                  </Typography>
                  <Box display="flex" flexWrap="wrap" justifyContent="center" gap={0.5}>
                    {profile.skills.slice(0, 5).map((skill) => (
                      <Chip key={skill} label={skill} size="small" sx={{ fontSize: '0.7rem' }} />
                    ))}
                    {profile.skills.length > 5 && (
                      <Chip label={`+${profile.skills.length - 5}`} size="small" color="primary" sx={{ fontSize: '0.7rem' }} />
                    )}
                  </Box>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, borderRadius: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
                {error}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>
                {success}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#1e1b4b' }}>
                Personal Information
              </Typography>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    required
                    disabled={saving}
                    variant="outlined"
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={profile.email}
                    onChange={handleChange}
                    required
                    disabled={saving}
                    variant="outlined"
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone"
                    name="phone"
                    value={profile.phone || ''}
                    onChange={handleChange}
                    disabled={saving}
                    variant="outlined"
                    placeholder="+1 234 567 8900"
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Location"
                    name="location"
                    value={profile.location || ''}
                    onChange={handleChange}
                    disabled={saving}
                    variant="outlined"
                    placeholder="City, Country"
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#1e1b4b' }}>
                Professional Information
              </Typography>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Experience"
                    name="experience"
                    value={profile.experience || ''}
                    onChange={handleChange}
                    placeholder="e.g., 2-3 years"
                    disabled={saving}
                    variant="outlined"
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Education"
                    name="education"
                    value={profile.education || ''}
                    onChange={handleChange}
                    placeholder="e.g., B.Tech Computer Science"
                    disabled={saving}
                    variant="outlined"
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Bio"
                    name="bio"
                    value={profile.bio || ''}
                    onChange={handleChange}
                    placeholder="Tell us about yourself, your career goals, and what you're looking for..."
                    disabled={saving}
                    variant="outlined"
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#1e1b4b' }}>
                Skills
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Select your skills from the dropdown or type to search
              </Typography>

              <Autocomplete
                multiple
                id="skills-select"
                options={SKILL_OPTIONS}
                value={profile.skills || []}
                onChange={handleSkillsChange}
                freeSolo
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip
                      label={option}
                      {...getTagProps({ index })}
                      key={option}
                      sx={{
                        bgcolor: '#dc2626',
                        color: 'white',
                        '& .MuiChip-deleteIcon': {
                          color: 'white',
                          '&:hover': {
                            color: '#fee2e2'
                          }
                        }
                      }}
                    />
                  ))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    variant="outlined"
                    placeholder="Select or type skills"
                    helperText="You can select multiple skills or type your own"
                  />
                )}
                sx={{ mb: 3 }}
              />

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#1e1b4b' }}>
                Resume
              </Typography>

              <Box sx={{ mb: 3 }}>
                <input
                  accept=".pdf"
                  style={{ display: 'none' }}
                  id="resume-upload"
                  type="file"
                  onChange={handleResumeUpload}
                  disabled={saving}
                />
                <label htmlFor="resume-upload">
                  <Button
                    variant="outlined"
                    component="span"
                    disabled={saving}
                    sx={{ borderColor: '#dc2626', color: '#dc2626', '&:hover': { borderColor: '#991b1b', bgcolor: 'rgba(220, 38, 38, 0.05)' } }}
                  >
                    Upload Resume (PDF)
                  </Button>
                </label>
                {profile.resume && (
                  <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
                    {typeof profile.resume === 'object' ? profile.resume.name : 'Resume uploaded'}
                  </Typography>
                )}
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<Save />}
                  disabled={saving}
                  sx={{
                    bgcolor: '#dc2626',
                    '&:hover': { bgcolor: '#991b1b' },
                    px: 4,
                    py: 1.5,
                    borderRadius: 2
                  }}
                >
                  {saving ? 'Saving...' : 'Save Profile'}
                </Button>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default UserProfile;
