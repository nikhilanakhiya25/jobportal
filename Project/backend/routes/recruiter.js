const express = require('express');
const router = express.Router();
const {
  getCompany,
  createOrUpdateCompany,
  getMyJobs,
  createJob,
  updateJob,
  deleteJob,
  getJobApplicants,
  updateApplicantStatus,
  getAnalytics,
  getMatchScore,
  bulkUpdateStatus,
  getAllUsers,
  getAllApplications,
  scoreApplicant
} = require('../controllers/recruiterController');
const { protect } = require('../middleware/authMiddleware');

// Company management routes
router.get('/company', protect, getCompany);
router.post('/company', protect, createOrUpdateCompany);

// Job management routes
router.get('/jobs', protect, getMyJobs);
router.post('/jobs', protect, createJob);
router.put('/jobs/:id', protect, updateJob);
router.delete('/jobs/:id', protect, deleteJob);

// Applicant management routes
router.get('/jobs/:id/applicants', protect, getJobApplicants);
router.put('/applicants/:id/status', protect, updateApplicantStatus);
router.put('/applicants/:id/score', protect, scoreApplicant);
router.post('/bulk-update-status', protect, bulkUpdateStatus);

// Analytics routes
router.get('/analytics', protect, getAnalytics);
router.get('/match-score/:jobId/:applicantId', protect, getMatchScore);

// ALL users and applications (for recruiters to see all data)
router.get('/all-users', protect, getAllUsers);
router.get('/all-applications', protect, getAllApplications);

module.exports = router;
