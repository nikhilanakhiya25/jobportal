import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Avatar,
  Button,
  Alert,
  TablePagination,
} from '@mui/material';
import axios from 'axios';

export default function ViewApplicants() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    fetchApplicants();
  }, [page, rowsPerPage]);

  const getAuthConfig = () => {
    const token = localStorage.getItem('token');
    return { headers: { Authorization: `Bearer ${token}` } };
  };

  const fetchApplicants = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:5000/api/admin/applicants?page=${page + 1}&limit=${rowsPerPage}`, getAuthConfig());
      setApplications(response.data.applicants || []);
    } catch (error) {
      console.error('Error fetching applicants:', error);
      setError('Failed to load applicants');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (applicantId, newStatus) => {
    try {
      setActionLoading(applicantId);
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/admin/applications/${applicantId}`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchApplicants();
    } catch (error) {
      setError('Failed to update application status. Please try again.');
      console.error('Error updating status:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied': return 'default';
      case 'Under Review': return 'primary';
      case 'Interview': return 'secondary';
      case 'Accepted': return 'success';
      case 'Rejected': return 'error';
      default: return 'default';
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (loading) {
    return <Typography>Loading applicants...</Typography>;
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        View Applicants
      </Typography>
      <Typography variant="body1" color="textSecondary" paragraph>
        View and manage all job applicants across the platform.
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Applicant</TableCell>
                <TableCell>Job Title</TableCell>
                <TableCell>Company</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Applied Date</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {applications.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No applicants found
                  </TableCell>
                </TableRow>
              ) : (
                applications.map((app) => (
                  <TableRow key={app._id}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{ mr: 2 }}>{app.applicant?.name?.charAt(0) || 'U'}</Avatar>
                        <Box>
                          <Typography variant="body1">{app.applicant?.name || 'Unknown'}</Typography>
                          <Typography variant="body2" color="text.secondary">{app.applicant?.email || 'N/A'}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>{app.job?.title || 'N/A'}</TableCell>
                    <TableCell>{app.job?.company || 'N/A'}</TableCell>
                    <TableCell>{app.job?.location || 'N/A'}</TableCell>
                    <TableCell>
                      <Chip label={app.status || 'Applied'} color={getStatusColor(app.status)} />
                    </TableCell>
                    <TableCell>
                      {app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : 'N/A'}
                    </TableCell>
                    <TableCell>
                      <Box display="flex" gap={1}>
                        <Button
                          size="small"
                          onClick={() => updateStatus(app._id, 'Under Review')}
                          disabled={actionLoading === app._id || (app.status !== 'Applied' && app.status !== 'Under Review')}
                        >
                          Review
                        </Button>
                        <Button
                          size="small"
                          onClick={() => updateStatus(app._id, 'Interview')}
                          disabled={actionLoading === app._id || app.status === 'Accepted' || app.status === 'Rejected'}
                        >
                          Interview
                        </Button>
                        <Button
                          size="small"
                          color="success"
                          onClick={() => updateStatus(app._id, 'Accepted')}
                          disabled={actionLoading === app._id || app.status === 'Rejected'}
                        >
                          Accept
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          onClick={() => updateStatus(app._id, 'Rejected')}
                          disabled={actionLoading === app._id || app.status === 'Accepted'}
                        >
                          Reject
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={-1}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      </Paper>
    </Box>
  );
}
