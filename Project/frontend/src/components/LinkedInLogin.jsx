import React, { useEffect, useRef } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { LinkedIn } from '@mui/icons-material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LinkedInLogin = ({ onSuccess, onError }) => {
  const navigate = useNavigate();
  const popupRef = useRef(null);
  
  // LinkedIn OAuth Configuration
  const clientId = process.env.REACT_APP_LINKEDIN_CLIENT_ID;
  const redirectUri = process.env.REACT_APP_LINKEDIN_REDIRECT_URI || 'http://localhost:3000/linkedin/callback';
  // Use OpenID Connect scopes (new LinkedIn API)
  const scope = 'openid profile email';

  // Check if LinkedIn is configured
  const isLinkedInConfigured = clientId && clientId !== 'YOUR_LINKEDIN_CLIENT_ID' && !clientId.includes('YOUR_');

  // Generate random state for security

  const generateState = () => {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  };

  const handleLinkedInLogin = () => {
    if (!isLinkedInConfigured) {
      alert('LinkedIn is not configured. Please set REACT_APP_LINKEDIN_CLIENT_ID in your .env file');
      return;
    }
    
    const state = generateState();

    localStorage.setItem('linkedin_oauth_state', state);
    
    const linkedinAuthUrl = `https://www.linkedin.com/oauth/v2/authorization?` +
      `response_type=code&` +
      `client_id=${clientId}&` +
      `redirect_uri=${encodeURIComponent(redirectUri)}&` +
      `state=${state}&` +
      `scope=${encodeURIComponent(scope)}`;
    
    // Open popup
    const width = 500;
    const height = 600;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;
    
    popupRef.current = window.open(
      linkedinAuthUrl,
      'LinkedInLogin',
      `width=${width},height=${height},left=${left},top=${top},toolbar=no,menubar=no,scrollbars=yes`
    );
  };

  useEffect(() => {

    const handleMessage = async (event) => {
      // Verify origin for security
      if (event.origin !== window.location.origin) return;
      
      if (event.data?.type === 'linkedin-auth-success') {
        const { code, state } = event.data;
        
        // Verify state to prevent CSRF attacks
        const savedState = localStorage.getItem('linkedin_oauth_state');
        if (state !== savedState) {
          console.error('State mismatch - possible CSRF attack');
          if (onError) {
            onError('Security validation failed');
          }
          return;
        }
        
        // Clean up
        localStorage.removeItem('linkedin_oauth_state');
        if (popupRef.current) {
          popupRef.current.close();
          popupRef.current = null;
        }
        
        try {
          console.log('LinkedIn Auth Code:', code);
          
          // Send authorization code to backend
          const response = await axios.post('http://localhost:5000/api/auth/linkedin', {
            code: code,
            redirectUri: redirectUri
          });

          if (response.data.token) {
            // Store token and user data
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
            
            // Call success callback
            if (onSuccess) {
              onSuccess(response.data);
            }
            
            // Redirect based on role
            const { role } = response.data.user;
            switch(role) {
              case 'admin':
                navigate('/admin/dashboard');
                break;
              case 'recruiter':
                navigate('/recruiter/dashboard');
                break;
              case 'jobseeker':
              default:
                navigate('/dashboard');
                break;
            }
          }
        } catch (error) {
          console.error('LinkedIn login error:', error);
          if (onError) {
            onError(error.response?.data?.message || 'LinkedIn login failed');
          }
        }
      }
      
      if (event.data?.type === 'linkedin-auth-error') {
        if (popupRef.current) {
          popupRef.current.close();
          popupRef.current = null;
        }
        const { error, errorDescription } = event.data;
        console.error('LinkedIn OAuth error:', error, errorDescription);
        if (onError) {
          onError(errorDescription || 'LinkedIn authentication failed');
        }
      }
    };

    window.addEventListener('message', handleMessage);
    
    return () => {
      window.removeEventListener('message', handleMessage);
      if (popupRef.current) {
        popupRef.current.close();
      }
    };
  }, [navigate, onSuccess, onError, redirectUri]);

  return (
    <Box sx={{ mt: 2, mb: 2 }}>
      <Button
        onClick={handleLinkedInLogin}
        variant="contained"
        fullWidth
        startIcon={<LinkedIn sx={{ fontSize: 20 }} />}
        sx={{ 
          backgroundColor: '#0077b5',
          color: 'white',
          fontSize: '16px',
          padding: '12px 24px',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          textTransform: 'none',
          fontWeight: 600,
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          transition: 'all 0.3s',
          '&:hover': {
            backgroundColor: '#005885',
            boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
          }
        }}
      >
        Continue with LinkedIn
      </Button>
      
      {!isLinkedInConfigured && (
        <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block', textAlign: 'center' }}>
          ⚠️ LinkedIn not configured. Add REACT_APP_LINKEDIN_CLIENT_ID to your .env file
        </Typography>
      )}
    </Box>

  );
};

export default LinkedInLogin;
