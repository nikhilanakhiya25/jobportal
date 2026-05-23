const Job = require('../models/Job');
const User = require('../models/User');
const Company = require('../models/Company');
const Application = require('../models/Application');
const { sendEmail } = require('../utils/emailService');

// @desc    Get recruiter's company profile
// @route   GET /api/recruiter/company
// @access  Private (Recruiters only)
const getCompany = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('company');
    
    if (!user.company) {
      return res.status(404).json({ message: 'No company profile found' });
    }

    res.json(user.company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create or update company profile
// @route   POST /api/recruiter/company
// @access  Private (Recruiters only)
const createOrUpdateCompany = async (req, res) => {
  try {
    const { name, description, industry, website, location, size, founded } = req.body;

    let company = await Company.findOne({ createdBy: req.user.id });

    if (company) {
      // Update existing company
      company.name = name || company.name;
      company.description = description || company.description;
      company.industry = industry || company.industry;
      company.website = website || company.website;
      company.location = location || company.location;
      company.size = size || company.size;
      company.founded = founded || company.founded;
      
      await company.save();
    } else {
      // Create new company
      company = await Company.create({
        name,
        description,
        industry,
        website,
        location,
        size,
        founded,
        createdBy: req.user.id
      });

      // Link company to user
      await User.findByIdAndUpdate(req.user.id, { company: company._id });
    }

    res.json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get recruiter's jobs with analytics
// @route   GET /api/recruiter/jobs
// @access  Private (Recruiters only)
const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user.id })
      .populate('applicants.user', 'name email skills resumeUrl')
      .sort({ createdAt: -1 });

    // Add analytics to each job
    const jobsWithAnalytics = jobs.map(job => {
      const totalApplicants = job.applicants.length;
      const shortlisted = job.applicants.filter(a => a.status === 'shortlisted').length;
      const rejected = job.applicants.filter(a => a.status === 'rejected').length;
      const pending = job.applicants.filter(a => a.status === 'pending').length;

      return {
        ...job.toObject(),
        analytics: {
          totalApplicants,
          shortlisted,
          rejected,
          pending,
          conversionRate: totalApplicants > 0 ? ((shortlisted / totalApplicants) * 100).toFixed(1) : 0
        }
      };
    });

    res.json(jobsWithAnalytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a job posting
// @route   POST /api/recruiter/jobs
// @access  Private (Recruiters only)
const createJob = async (req, res) => {
  try {
    const { title, description, skillsRequired, experience, salary, location } = req.body;

    // Check if recruiter has a company
    const user = await User.findById(req.user.id).populate('company');
    
    const job = await Job.create({
      title,
      description,
      skillsRequired,
      experience,
      salary,
      location,
      company: user.company ? user.company.name : 'Unknown Company',
      postedBy: req.user.id
    });

    // Add job to company's jobs array if company exists
    if (user.company) {
      await Company.findByIdAndUpdate(user.company._id, {
        $push: { jobs: job._id }
      });
    }

    const populatedJob = await Job.findById(job._id)
      .populate('postedBy', 'name email')
      .populate('applicants.user', 'name email skills');

    res.status(201).json(populatedJob);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a job
// @route   PUT /api/recruiter/jobs/:id
// @access  Private (Recruiters only)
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
    ).populate('postedBy', 'name email')
     .populate('applicants.user', 'name email skills');

    res.json(updatedJob);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a job
// @route   DELETE /api/recruiter/jobs/:id
// @access  Private (Recruiters only)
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

    // Delete all applications for this job
    await Application.deleteMany({ job: req.params.id });

    // Remove job from company's jobs array
    await Company.findByIdAndUpdate(job.postedBy, {
      $pull: { jobs: job._id }
    });

    await Job.findByIdAndDelete(req.params.id);

    res.json({ message: 'Job removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get applicants for a specific job
// @route   GET /api/recruiter/jobs/:id/applicants
// @access  Private (Recruiters only)
const getJobApplicants = async (req, res) => {
  try {
    const { search } = req.query;
    
    const job = await Job.findById(req.params.id)
      .populate({
        path: 'applicants.user',
        select: 'name email skills resumeUrl'
      });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user is the job poster
    if (job.postedBy.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to view these applicants' });
    }

    let applicants = job.applicants;

    // Filter by username if search query is provided
    if (search) {
      applicants = applicants.filter(applicant => 
        applicant.user && 
        applicant.user.name && 
        applicant.user.name.toLowerCase().includes(search.toLowerCase())
      );
    }

// Calculate match scores for each applicant and get Application _id
    const applicantsWithScores = await Promise.all(applicants.map(async (applicant) => {
      const matchScore = calculateMatchScore(job, applicant.user);
      
      // Find the Application document to get the proper _id
      const applicationDoc = await Application.findOne({
        job: job._id,
        applicant: applicant.user._id
      });

      return {
        ...applicant.toObject(),
        _id: applicationDoc ? applicationDoc._id : applicant._id,
        status: applicationDoc ? applicationDoc.status : applicant.status,
        appliedAt: applicationDoc ? applicationDoc.appliedAt : applicant.appliedAt,
        matchScore,
        skillGap: matchScore.skillGap,
        // Include recruiter score fields
        recruiterScore: applicationDoc ? applicationDoc.recruiterScore : null,
        scoredAt: applicationDoc ? applicationDoc.scoredAt : null,
        recruiterNotes: applicationDoc ? applicationDoc.recruiterNotes : ''
      };
    }));

    // Sort by match score (highest first)
    applicantsWithScores.sort((a, b) => b.matchScore.percentage - a.matchScore.percentage);

    res.json({
      job: {
        _id: job._id,
        title: job.title,
        company: job.company,
        skillsRequired: job.skillsRequired
      },
      applicants: applicantsWithScores
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update applicant status
// @route   PUT /api/recruiter/applicants/:id/status
// @access  Private (Recruiters only)
const updateApplicantStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Update status
    application.status = status;
    if (notes) application.notes = notes;
    await application.save();

    // Also update in Job's applicants array for consistency
    await Job.findOneAndUpdate(
      { _id: application.job, 'applicants.user': application.applicant },
      { $set: { 'applicants.$.status': status } }
    );

    res.status(200).json({
      success: true,
      message: 'Status updated successfully',
      application
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get recruiter dashboard analytics
// @route   GET /api/recruiter/analytics
// @access  Private (Recruiters only)
const getAnalytics = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user.id });
    const totalJobs = jobs.length;
    
    // Get all applications for recruiter's jobs
    const jobIds = jobs.map(job => job._id);
    const applications = await Application.find({ job: { $in: jobIds } })
      .populate('applicant', 'name email skills')
      .populate('job', 'title');

    const totalApplications = applications.length;
    const shortlisted = applications.filter(a => a.status === 'shortlisted').length;
    const rejected = applications.filter(a => a.status === 'rejected').length;
    const pending = applications.filter(a => a.status === 'pending').length;
    const accepted = applications.filter(a => a.status === 'accepted').length;

    // Job performance data
    const jobPerformance = jobs.map(job => {
      const jobApps = applications.filter(a => a.job._id.toString() === job._id.toString());
      return {
        jobId: job._id,
        title: job.title,
        totalApplicants: jobApps.length,
        shortlisted: jobApps.filter(a => a.status === 'shortlisted').length,
        rejected: jobApps.filter(a => a.status === 'rejected').length,
        pending: jobApps.filter(a => a.status === 'pending').length,
        postedDate: job.createdAt
      };
    });

    // Recent applications
    // Recent applications with match scores
    const recentApplicationsWithPromises = applications
      .sort((a, b) => b.appliedAt - a.appliedAt)
      .slice(0, 5);

    const recentApplications = await Promise.all(
      recentApplicationsWithPromises.map(async (app) => {
        const matchScore = calculateMatchScore(app.job, app.applicant);
        return {
          _id: app._id,
          applicantName: app.applicant.name,
          jobTitle: app.job.title,
          status: app.status,
          appliedAt: app.appliedAt,
          matchScore
        };
      })
    );

    res.json({
      overview: {
        totalJobs,
        totalApplications,
        shortlisted,
        rejected,
        pending,
        accepted,
        conversionRate: totalApplications > 0 ? ((shortlisted / totalApplications) * 100).toFixed(1) : 0
      },
      jobPerformance,
      recentApplications
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Calculate match score between job and candidate
// @route   GET /api/recruiter/match-score/:jobId/:applicantId
// @access  Private (Recruiters only)
const getMatchScore = async (req, res) => {
  try {
    const { jobId, applicantId } = req.params;

    const job = await Job.findById(jobId);
    const applicant = await User.findById(applicantId).select('name skills resumeUrl');

    if (!job || !applicant) {
      return res.status(404).json({ message: 'Job or applicant not found' });
    }

    const matchScore = calculateMatchScore(job, applicant);

    res.json({
      job: {
        _id: job._id,
        title: job.title,
        skillsRequired: job.skillsRequired
      },
      applicant: {
        _id: applicant._id,
        name: applicant.name,
        skills: applicant.skills
      },
      matchScore
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Helper function to calculate match score
const calculateMatchScore = (job, applicant) => {
  if (!applicant.skills || applicant.skills.length === 0) {
    return {
      percentage: 0,
      matchedSkills: [],
      missingSkills: job.skillsRequired || [],
      skillGap: job.skillsRequired || []
    };
  }

  const requiredSkills = job.skillsRequired || [];
  const applicantSkills = applicant.skills.map(skill => skill.toLowerCase());

  const matchedSkills = requiredSkills.filter(skill => 
    applicantSkills.some(applicantSkill => 
      applicantSkill.includes(skill.toLowerCase()) || 
      skill.toLowerCase().includes(applicantSkill)
    )
  );

  const missingSkills = requiredSkills.filter(skill => 
    !applicantSkills.some(applicantSkill => 
      applicantSkill.includes(skill.toLowerCase()) || 
      skill.toLowerCase().includes(applicantSkill)
    )
  );

  const percentage = requiredSkills.length > 0 
    ? Math.round((matchedSkills.length / requiredSkills.length) * 100) 
    : 0;

  return {
    percentage,
    matchedSkills,
    missingSkills,
    skillGap: missingSkills
  };
};

// @desc    Bulk update applicant statuses
// @route   PUT /api/recruiter/bulk-update-status
// @access  Private (Recruiters only)
const bulkUpdateStatus = async (req, res) => {
  try {
    const { applicationIds, status, notes } = req.body;

    const results = await Promise.all(
      applicationIds.map(async (appId) => {
        try {
          const application = await Application.findById(appId)
            .populate('applicant', 'name email')
            .populate('job', 'title company postedBy');

          if (!application) {
            return { appId, success: false, error: 'Application not found' };
          }

          // Verify ownership
          if (application.job.postedBy.toString() !== req.user.id) {
            return { appId, success: false, error: 'Not authorized' };
          }

          // Update status
          application.status = status;
          if (notes) application.notes = notes;
          await application.save();

          // Update job's applicants array
          await Job.findOneAndUpdate(
            { _id: application.job._id, 'applicants.user': application.applicant._id },
            { $set: { 'applicants.$.status': status } }
          );

          // Send email notification
          const emailSubject = `Application Status Update - ${application.job.title}`;
          const emailBody = `
            Dear ${application.applicant.name},

            Your application for "${application.job.title}" at ${application.job.company} has been ${status}.

            ${notes ? `Notes: ${notes}` : ''}

            Best regards,
            Hiring Team
          `;

          await sendEmail({
            to: application.applicant.email,
            subject: emailSubject,
            text: emailBody
          });

          return { appId, success: true };
        } catch (error) {
          return { appId, success: false, error: error.message };
        }
      })
    );

    const successful = results.filter(r => r.success).length;
    const failed = results.filter(r => !r.success).length;

    res.json({
      message: `Bulk update completed: ${successful} successful, ${failed} failed`,
      results
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get users (only job seekers for recruiters)
// @route   GET /api/recruiter/all-users
// @access  Private (Recruiters only)
const getAllUsers = async (req, res) => {
  try {
    const { role, accountStatus, search, page = 1, limit = 20 } = req.query;
    
    // Recruiters can only see job seekers (not other recruiters or admins)
    let query = { role: 'jobseeker' };
    
    if (accountStatus) query.accountStatus = accountStatus;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(query);

    res.json({
      users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching all users:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get ALL applications for recruiter's company jobs
// @route   GET /api/recruiter/all-applications
// @access  Private (Recruiters only)
const getAllApplications = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    
    // Get recruiter's company
    const user = await User.findById(req.user.id).populate('company');
    
    // Get all jobs posted by this recruiter
    const recruiterJobs = await Job.find({ postedBy: req.user.id }).select('_id');
    const jobIds = recruiterJobs.map(job => job._id);
    
    let query = { job: { $in: jobIds } };
    
    if (status) query.status = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    // Get applications for recruiter's jobs only
    const applications = await Application.find(query)
      .populate({
        path: 'job',
        select: 'title company location postedBy',
        populate: { path: 'postedBy', select: 'name email' }
      })
      .populate({
        path: 'applicant',
        select: 'name email skills resumeUrl location'
      })
      .sort({ appliedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Application.countDocuments(query);

    // Get stats for recruiter's applications only
    const stats = await Application.aggregate([
      { $match: { job: { $in: jobIds } } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    res.json({
      applications,
      companyName: user.company?.name || 'My Company',
      stats: stats.map(s => ({ status: s._id, count: s.count })),
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching all applications:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Score an applicant
// @route   PUT /api/recruiter/applicants/:id/score
// @access  Private (Recruiters only)
const scoreApplicant = async (req, res) => {
  try {
    const { id } = req.params;
    const { recruiterScore, recruiterNotes } = req.body;

    // Validate score is between 0 and 100
    if (recruiterScore !== undefined && (recruiterScore < 0 || recruiterScore > 100)) {
      return res.status(400).json({ message: 'Score must be between 0 and 100' });
    }

    const application = await Application.findById(id)
      .populate('job', 'title postedBy')
      .populate('applicant', 'name email');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if recruiter owns this job
    if (application.job.postedBy.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to score this applicant' });
    }

    // Update recruiter score
    application.recruiterScore = recruiterScore;
    application.scoredBy = req.user.id;
    application.scoredAt = new Date();
    if (recruiterNotes !== undefined) {
      application.recruiterNotes = recruiterNotes;
    }

    await application.save();

    res.json({
      message: 'Applicant scored successfully',
      application: {
        _id: application._id,
        recruiterScore: application.recruiterScore,
        scoredAt: application.scoredAt,
        recruiterNotes: application.recruiterNotes,
        status: application.status
      }
    });
  } catch (error) {
    console.error('Error scoring applicant:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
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
};
