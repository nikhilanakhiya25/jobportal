import React, { useEffect } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

const LinkedInCallback = () => {
  useEffect(() => {
    // Parse URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    const state = urlParams.get('state');
    const error = urlParams.get('error');
    const errorDescription = urlParams.get('error_description');

    // Send message to parent window
    if (window.opener) {
      if (code) {
        // Success - send auth code to parent
        window.opener.postMessage({
          type: 'linkedin-auth-success',
          code: code,
          state: state
        }, window.location.origin);
      } else if (error) {
        // Error - send error to parent
        window.opener.postMessage({
          type: 'linkedin-auth-error',
          error: error,
          errorDescription: errorDescription
        }, window.location.origin);
      }
      
      // Close this window after sending message
      setTimeout(() => {
        window.close();
      }, 100);
    }
  }, []);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        bgcolor: '#f5f5f5'
      }}
    >
      <CircularProgress sx={{ color: '#0077b5', mb: 2 }} />
      <Typography variant="h6" sx={{ color: '#333' }}>
        Processing LinkedIn Login...
      </Typography>
      <Typography variant="body2" sx={{ color: '#666', mt: 1 }}>
        Please wait while we complete the authentication.
      </Typography>
    </Box>
  );
};

export default LinkedInCallback;
