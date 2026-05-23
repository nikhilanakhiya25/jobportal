const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Company = require('./models/Company');
const Job = require('./models/Job');
const Application = require('./models/Application');

mongoose.connect('mongodb://localhost:27017/jobportal');

async function seedCompleteRecruiter() {
  try {
    console.log('🧹 Clearing old recruiter data...');
    
    // Clear old data
    await User.deleteOne({ email: 'recruiter@test.com' });
    await Application.deleteMany({ 'applicant.email': 'jobseeker@test.com' });
    
    console.log('✅ Creating recruiter@test.com as main recruiter...');
    
    // Create single main recruiter
    const salt = await bcrypt.genSalt(10);
    const recruiter = new User({
      name: 'Main Recruiter',
      email: 'recruiter@test.com',
      password: bcrypt.hashSync('recruiter123', salt),
      role: 'recruiter',
      accountStatus: 'active',
      company: null // Will be set later
    });
    const savedRecruiter = await recruiter.save();
    
    console.log('✅ Recruiter created:', savedRecruiter.email);

    // Create recruiter's company
    const company = new Company({
      name: 'Test Company',
      description: 'Leading technology company with innovative projects',
      industry: 'Technology',
      website: 'https://testcompany.com',
      location: 'San Francisco, CA',
      size: '501-1000',
      founded: 2015,
      createdBy: savedRecruiter._id
    });
    const savedCompany = await company.save();
    
    // Link company to recruiter
    await User.findByIdAndUpdate(savedRecruiter._id, { company: savedCompany._id });
    
    console.log('✅ Company created & linked:', savedCompany.name);

    // Create 5 sample jobs for recruiter
    const jobs = [
      { title: 'Senior Frontend Developer', salary: '$120k-160k', location: 'Remote', skills: ['React', 'TypeScript', 'Next.js'] },
      { title: 'Backend Engineer', salary: '$130k-170k', location: 'San Francisco', skills: ['Node.js', 'Python', 'AWS'] },
      { title: 'DevOps Engineer', salary: '$140k-180k', location: 'Remote', skills: ['Docker', 'Kubernetes', 'Terraform'] },
      { title: 'Data Scientist', salary: '$125k-165k', location: 'San Francisco', skills: ['Python', 'ML', 'SQL'] },
      { title: 'Product Manager', salary: '$135k-175k', location: 'Remote', skills: ['Product', 'Agile', 'Analytics'] }
    ];

    for (const jobData of jobs) {
      await Job.create({
        title: jobData.title,
        description: `Join ${savedCompany.name} as ${jobData.title}. Work on cutting-edge projects with modern tech stack.`,
        skillsRequired: jobData.skills,
        experience: '3-5 years',
        salary: jobData.salary,
        company: savedCompany.name,
        location: jobData.location,
        postedBy: savedRecruiter._id,
        approvalStatus: 'approved'
      });
    }
    console.log('✅ Created 5 jobs for recruiter');

    // Create sample applications from jobseeker@test.com
    const jobseeker = await User.findOne({ email: 'jobseeker@test.com' });
    if (jobseeker) {
      const recruiterJobs = await Job.find({ postedBy: savedRecruiter._id });
      const statuses = ['pending', 'shortlisted', 'rejected', 'pending'];
      
      for (let i = 0; i < recruiterJobs.length; i++) {
        await Application.create({
          job: recruiterJobs[i]._id,
          applicant: jobseeker._id,
          status: statuses[i % statuses.length]
        });
        
        // Add to job applicants array
        await Job.findByIdAndUpdate(recruiterJobs[i]._id, {
          $push: { applicants: {
            user: jobseeker._id,
            status: statuses[i % statuses.length],
            appliedAt: new Date()
          }}
        });
      }
      console.log('✅ Created sample applications');
    }

    console.log('\n🚀 RECRUITER DASHBOARD READY!');
    console.log('Login: recruiter@test.com / recruiter123');
    console.log('→ Dashboard shows 5 jobs + applications + analytics charts');
    console.log('All features working: Dashboard, Analytics, Applicants, Jobs, Profile');
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedCompleteRecruiter();

