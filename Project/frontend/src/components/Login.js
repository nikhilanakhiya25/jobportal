import React, { useState, useContext, useEffect } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Link,
  Avatar,
  Grid,
  Divider,
  Chip
} from '@mui/material';
import { LockOutlined } from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import LinkedInLogin from './LinkedInLogin';
import axios from 'axios';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [selectedRole, setSelectedRole] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loginResult, setLoginResult] = useState(null);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // Test credentials - matching the seed files
  const testCredentials = {
    admin: { email: 'admin@test.com', password: '123456', name: 'Admin', role: 'admin' },
    jobseeker: { email: 'jobseeker@test.com', password: '123456', name: 'Job Seeker', role: 'jobseeker' },
    // Company recruiters - each recruiter manages their own company
    tech: { email: 'tech@company.com', password: '123456', name: 'Tech Solutions Recruiter', role: 'recruiter' },
    global: { email: 'global@company.com', password: '123456', name: 'Global Services Recruiter', role: 'recruiter' },
    startup: { email: 'startup@company.com', password: '123456', name: 'Startup Hub Recruiter', role: 'recruiter' }
  };

  // Function to create test user
  const createTestUser = async (role) => {
    try {
      const creds = testCredentials[role];
      console.log('Creating test user for role:', role, creds);
      const response = await axios.post('http://localhost:5000/api/auth/create-test-user', {
        email: creds.email,
        password: creds.password,
        name: creds.name,
        role: creds.role
      });
      console.log('Test user created/updated:', response.data);
      return true;
    } catch (err) {
      console.log('Create user error:', err.response?.data || err.message);
      // Continue anyway - user might already exist
      return false;
    }
  };

  // Auto-fill jobseeker credentials on component mount
  useEffect(() => {
    handleRoleSelect('jobseeker');
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRoleSelect = async (role) => {
    setSelectedRole(role);
    setLoading(true);
    setError('');

    try {
      // Try to create the test user first
      await createTestUser(role);
      
      // Then set the form data
      const creds = testCredentials[role];
      setFormData({
        email: creds.email,
        password: creds.password
      });
    } catch (err) {
      console.error('Error setting up test user:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('Attempting login with:', formData.email);
      const result = await login(formData.email, formData.password);
      console.log('Login result:', result);
      setLoginResult(result);
      
      // Redirect based on user role
      const userRole = result.user?.role;
      
      if (userRole === 'admin') {
        navigate('/admin');
      } else if (userRole === 'recruiter') {
        navigate('/recruiter/dashboard');
      } else if (userRole === 'jobseeker') {
        navigate('/jobseeker/dashboard');
      } else {
        navigate('/jobseeker/dashboard');
      }

    } catch (err) {
      console.error('Login error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container component="main" maxWidth="sm">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
          <LockOutlined />
        </Avatar>
        <Typography component="h1" variant="h5">
          Sign In
        </Typography>
        <Paper
          elevation={3}
          sx={{
            padding: 4,
            width: '100%',
            mt: 2
          }}
        >
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {loginResult && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Login successful! Role: <Chip 
                label={loginResult.user?.role} 
                color="primary" 
                size="small" 
                sx={{ ml: 1 }}
              />
            </Alert>
          )}

          {/* Role Selection for Testing */}
          <Box sx={{ mb: 3, p: 2, bgcolor: 'background.paper', borderRadius: 1 }}>
            <Typography variant="subtitle2" color="textSecondary" gutterBottom>
              Quick Test Login (Click to auto-create user & login):
            </Typography>
            <Box display="flex" gap={1} flexWrap="wrap">
              <Button
                size="small"
                variant={selectedRole === 'jobseeker' ? 'contained' : 'outlined'}
                color="primary"
                onClick={() => handleRoleSelect('jobseeker')}
                disabled={loading}
              >
                Job Seeker
              </Button>
              <Button
                size="small"
                variant={selectedRole === 'recruiter' ? 'contained' : 'outlined'}
                color="secondary"
                onClick={() => handleRoleSelect('recruiter')}
                disabled={loading}
              >
                Recruiter
              </Button>
              <Button
                size="small"
                variant={selectedRole === 'admin' ? 'contained' : 'outlined'}
                color="error"
                onClick={() => handleRoleSelect('admin')}
                disabled={loading}
              >
                Admin
              </Button>
            </Box>
            <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
              Click a role above - it will auto-create test user and fill credentials
            </Typography>
          </Box>

          <Divider sx={{ mb: 2 }} />

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </Button>
            
            <Divider sx={{ my: 2 }}>
              <Chip label="OR" size="small" />
            </Divider>
            
            <LinkedInLogin 
              onSuccess={(data) => {
                setLoginResult(data);
                const userRole = data.user?.role;
                if (userRole === 'admin') {
                  navigate('/admin');
                } else if (userRole === 'recruiter') {
                  navigate('/recruiter/dashboard');
                } else {
                  navigate('/jobseeker/dashboard');
                }
              }}
              onError={(errorMsg) => {
                setError(errorMsg);
              }}
            />
            
            <Grid container justifyContent="flex-end" sx={{ mt: 2 }}>
              <Grid item>
                <Link component={RouterLink} to="/register" variant="body2">
                  Don't have an account? Sign Up
                </Link>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;

