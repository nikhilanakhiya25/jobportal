import React from 'react';
import { Box, Container } from '@mui/material';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function MainLayout({ children }) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex' }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <Container maxWidth="xl" sx={{ flexGrow: 1, py: 4, px: { xs: 2, sm: 3 }, mt: { xs: 8, sm: 0 } }}>
          {children}
        </Container>
      </Box>
    </Box>
  );
}
