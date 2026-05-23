const Job = require('../models/Job');
const User = require('../models/User');
const Application = require('../models/Application');

// @desc    Get all jobs (paginated)
// @route   GET /api/jobs
// @access  Public
const getJobs = async (req, res) => {
  try {
    const { search, skills, experience, salary, location, company, companyId, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * parseInt(limit);

    let query = {};

    // Search by title, description, or company
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by company name
    if (company) {
      query.company = { $regex: company, $options: 'i' };
    }

    // Filter by exact company ID
    if (companyId) {
      query.company = companyId;
    }

    // Filter by location
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    // Filter by skills
    if (skills) {
      const skillsArray = skills.split(',').map(skill => skill.trim());
      query.skillsRequired = { $in: skillsArray };
    }

    // Filter by experience
    if (experience) {
      query.experience = experience;
    }

    // Filter by salary range
    if (salary) {
      const [min, max] = salary.split('-').map(s => parseInt(s));
      if (max) {
        query.salary = { $gte: min, $lte: max };
      } else {
        query.salary = { $gte: min };
      }
    }

    const jobs = await Job.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('postedBy', 'name email role')
      .sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Public
const getJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('postedBy', 'name email role')
      .populate('applicants.user', 'name email skills');

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a job
// @route   POST /api/jobs
// @access  Private (Recruiters only)
const createJob = async (req, res) => {
  try {
    const { title, description, skillsRequired, experience, salary, company, location } = req.body;

    const job = await Job.create({
      title,
      description,
      skillsRequired,
      experience,
      salary,
      company,
      location,
      postedBy: req.user.id
    });

    const populatedJob = await Job.findById(job._id).populate('postedBy', 'name email role');

    res.status(201).json(populatedJob);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a job
// @route   PUT /api/jobs/:id
// @access  Private (Job poster only)
const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user is the job poster
    if (job.postedBy.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to update this job' });
    }

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('postedBy', 'name email role');

    res.json(updatedJob);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a job
// @route   DELETE /api/jobs/:id
// @access  Private (Job poster only)
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user is the job poster
    if (job.postedBy.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to delete this job' });
    }

    await Job.findByIdAndDelete(req.params.id);

    res.json({ message: 'Job removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Apply for a job
// @route   POST /api/jobs/:id/apply
// @access  Private (Jobseekers only)
const applyForJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user already applied in Job's applicants array
    const alreadyApplied = job.applicants.some(
      app => app.user && app.user.toString() === req.user.id
    );

    if (alreadyApplied) {
      return res.status(400).json({ message: 'Already applied for this job' });
    }

    // Also check in Application model
    const existingApplication = await Application.findOne({
      job: req.params.id,
      applicant: req.user.id
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'Already applied for this job' });
    }

    // Get user details
    const user = await User.findById(req.user.id).select('name email skills resumeUrl');

    // Add applicant to Job's applicants array
    job.applicants.push({
      user: req.user.id,
      appliedAt: new Date(),
      status: 'pending'
    });
    await job.save();

    // Create application record
    const application = await Application.create({
      job: req.params.id,
      applicant: req.user.id,
      status: 'pending'
    });

    // Populate the application for response
    const populatedApplication = await Application.findById(application._id)
      .populate('applicant', 'name email skills resumeUrl')
      .populate('job', 'title company location');

    res.status(201).json({
      message: 'Application submitted successfully',
      application: populatedApplication
    });
  } catch (error) {
    console.error('Apply job error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get jobs posted by current user
// @route   GET /api/jobs/recruiter/my-jobs
// @access  Private (Recruiters only)
const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user.id })
      .populate('applicants.user', 'name email skills resumeUrl')
      .sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get job count for pagination
// @route   GET /api/jobs/count
// @access  Public
const getJobCount = async (req, res) => {
  try {
    const { search, skills, experience, salary, location, company, companyId } = req.query;

    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }

    if (company) {
      query.company = { $regex: company, $options: 'i' };
    }

    if (companyId) {
      query.company = companyId;
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (skills) {
      const skillsArray = skills.split(',').map(skill => skill.trim());
      query.skillsRequired = { $in: skillsArray };
    }

    if (experience) {
      query.experience = experience;
    }

    if (salary) {
      const [min, max] = salary.split('-').map(s => parseInt(s));
      if (max) {
        query.salary = { $gte: min, $lte: max };
      } else {
        query.salary = { $gte: min };
      }
    }

    const count = await Job.countDocuments(query);
    res.json(count);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getJobs,
  getJobCount,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  applyForJob,
  getMyJobs
};
