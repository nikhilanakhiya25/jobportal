const mongoose = require('mongoose');
const Job = require('./models/Job');
const Company = require('./models/Company');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/jobportal');

async function seedExtendedJobs() {
  try {
    console.log('🔄 Seeding 100+ jobs for all companies...');

    // Get all companies
    const companies = await Company.find({});
    const recruiters = await User.find({ role: 'recruiter' });
    
    if (recruiters.length === 0) {
      console.log('No recruiters found. Create one first.');
      return;
    }
    
    const recruiter = recruiters[0];

    const jobTitles = [
      'Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
      'Data Scientist', 'Machine Learning Engineer', 'DevOps Engineer', 'QA Engineer',
      'Product Manager', 'Business Analyst', 'UX Designer', 'UI Designer',
      'Digital Marketer', 'Sales Executive', 'HR Manager', 'Accountant',
      'Operations Manager', 'Project Manager', 'Financial Analyst', 'Marketing Manager'
    ];

    const locations = ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Pune', 'Chennai', 'Remote'];

    let totalJobs = 0;
    
    for (const company of companies) {
      const numJobs = 2 + Math.floor(Math.random() * 3); // 2-4 jobs per company
      
      for (let i = 0; i < numJobs; i++) {
        const job = await Job.create({
          title: jobTitles[Math.floor(Math.random() * jobTitles.length)],
          description: `Exciting opportunity at ${company.name} for a talented ${jobTitles[Math.floor(Math.random() * 10)]}. Join our innovative team and grow your career.`,
          skillsRequired: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker'],
          experience: ['0-1 years', '1-3 years', '3-5 years'][Math.floor(Math.random() * 3)],
          salary: '$50k - $100k',
          location: locations[Math.floor(Math.random() * locations.length)],
          company: company.name,
          postedBy: recruiter._id,
          approvalStatus: 'approved'
        });
        
        totalJobs++;
      }
    }

    console.log(`✅ Created ${totalJobs} jobs! Every company now has 2-4 jobs.`);
    console.log('Restart frontend to see updated job counts.');
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedExtendedJobs();

