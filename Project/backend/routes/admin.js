const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getAdminStats,
  getAllUsers,
  updateUser,
  deleteUser,
  getAllJobs,
  updateJobStatus,
  deleteJob,
  getAnalytics,
  getActivityLogs
} = require('../controllers/adminController');


// All admin routes require admin role
router.use(protect);

// Admin dashboard stats
router.get('/stats', (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin role required.' });
  }
  next();
}, getAdminStats);

// User management
router.get('/users', (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin role required.' });
  }
  next();
}, getAllUsers);

router.put('/users/:id', (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin role required.' });
  }
  next();
}, updateUser);

router.delete('/users/:id', (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin role required.' });
  }
  next();
}, deleteUser);

// Job management
router.get('/jobs', (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin role required.' });
  }
  next();
}, getAllJobs);

router.put('/jobs/:id', (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin role required.' });
  }
  next();
}, updateJobStatus);

router.delete('/jobs/:id', (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin role required.' });
  }
  next();
}, deleteJob);

// Analytics
router.get('/analytics', (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin role required.' });
  }
  next();
}, getAnalytics);

// Activity Logs
router.get('/logs', (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin role required.' });
  }
  next();
}, getActivityLogs);

// Application management - View all applications with applicant details
router.get('/applications', (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin role required.' });
  }
  next();
}, async (req, res) => {
  try {
    const Application = require('../models/Application');
    const User = require('../models/User');
    const { page = 1, limit = 20, status, search } = req.query;
    
    let query = {};
    if (status) query.status = status;

    // Filter by applicant name if search query is provided
    if (search) {
      const users = await User.find({ 
        name: { $regex: search, $options: 'i' } 
      }).select('_id');
      const userIds = users.map(u => u._id);
      query.applicant = { $in: userIds };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const applications = await Application.find(query)
      .populate('applicant', 'name email skills resumeUrl')
      .populate({
        path: 'job',
        select: 'title company location salary',
        populate: { path: 'postedBy', select: 'name email' }
      })
      .sort({ appliedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Application.countDocuments(query);

    res.json({
      applications,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// View all applicants across all jobs (admin view)
router.get('/applicants', (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin role required.' });
  }
  next();
}, async (req, res) => {
  try {
    const Job = require('../models/Job');
    const { search } = req.query;
    
    let query = {};
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }

    const jobs = await Job.find(query)
      .populate('postedBy', 'name email')
      .populate('applicants.user', 'name email skills resumeUrl')
      .sort({ createdAt: -1 });

    // Flatten all applicants with job info
    const allApplicants = [];
    jobs.forEach(job => {
      job.applicants.forEach(app => {
        allApplicants.push({
          _id: app._id,
          applicant: app.user,
          job: {
            _id: job._id,
            title: job.title,
            company: job.company,
            location: job.location,
            salary: job.salary,
            postedBy: job.postedBy
          },
          status: app.status,
          appliedAt: app.appliedAt
        });
      });
    });

    // Sort by most recent
    allApplicants.sort((a, b) => new Date(b.appliedAt) - new Date(a.appliedAt));

    res.json({
      totalApplicants: allApplicants.length,
      applicants: allApplicants
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

