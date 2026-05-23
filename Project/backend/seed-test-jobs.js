
// Seed script to create test jobs for companies
const mongoose = require('mongoose');
const User = require('./models/User');
const Company = require('./models/Company');
const Job = require('./models/Job');

async function seedTestJobs() {
  try {
    await mongoose.connect('mongodb://localhost:27017/jobportal');
    console.log('Connected to MongoDB');

    // Get recruiters and their companies
    const recruiters = await User.find({ role: 'recruiter', email: { $in: ['tech@company.com', 'global@company.com', 'startup@company.com'] } }).populate('company');
    
    console.log('Found ' + recruiters.length + ' recruiters');

    const jobsData = [
      // Tech Solutions Inc jobs
      {
        title: 'Senior JavaScript Developer',
        description: 'We are looking for an experienced JavaScript developer to join our team.',
        skillsRequired: ['JavaScript', 'React', 'Node.js', 'TypeScript'],
        experience: '3-5 years',
        salary: '$80,000 - $120,000',
        location: 'San Francisco, CA'
      },
      {
        title: 'Python Backend Engineer',
        description: 'Join our backend team to build scalable APIs.',
        skillsRequired: ['Python', 'Django', 'PostgreSQL', 'AWS'],
        experience: '3-5 years',
        salary: '$90,000 - $130,000',
        location: 'Remote'
      },
      // Global Services Ltd jobs
      {
        title: 'Business Analyst',
        description: 'Help our clients transform their businesses.',
        skillsRequired: ['Business Analysis', 'SQL', 'Excel', 'Communication'],
        experience: '1-3 years',
        salary: '$60,000 - $80,000',
        location: 'New York, NY'
      },
      {
        title: 'Project Manager',
        description: 'Lead projects for Fortune 500 clients.',
        skillsRequired: ['Project Management', 'Agile', 'Scrum', 'JIRA'],
        experience: '5+ years',
        salary: '$100,000 - $140,000',
        location: 'New York, NY'
      },
      // Startup Hub jobs
      {
        title: 'Full Stack Developer',
        description: 'Build the next big thing at our startup.',
        skillsRequired: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
        experience: '1-3 years',
        salary: '$70,000 - $100,000',
        location: 'Austin, TX'
      },
      {
        title: 'Mobile App Developer',
        description: 'Create amazing mobile experiences.',
        skillsRequired: ['React Native', 'iOS', 'Android', 'Firebase'],
        experience: '1-3 years',
        salary: '$65,000 - $90,000',
        location: 'Austin, TX'
      }
    ];

    let jobsCreated = 0;
    let jobIndex = 0;

    for (const recruiter of recruiters) {
      if (!recruiter.company) {
        console.log('Skipping recruiter without company: ' + recruiter.email);
        continue;
      }

      // Create 2 jobs per company
      for (let i = 0; i < 2; i++) {
        if (jobIndex >= jobsData.length) break;
        
        const jobInfo = jobsData[jobIndex];
        jobIndex++;

        const job = await Job.create({
          ...jobInfo,
          company: recruiter.company.name,
          postedBy: recruiter._id,
          approvalStatus: 'approved'
        });
        
        // Add job to company
        await Company.findByIdAndUpdate(recruiter.company._id, {
          $push: { jobs: job._id }
        });

        console.log('Created job: ' + job.title + ' at ' + recruiter.company.name);
        jobsCreated++;
      }
    }

    console.log('\nTotal jobs created: ' + jobsCreated);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

seedTestJobs();


