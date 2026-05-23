
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/jobportal').then(async () => {
  const Job = require('./models/Job');
  const User = require('./models/User');
  const Company = require('./models/Company');

  // Get all recruiters
  const recruiters = await User.find({ role: 'recruiter' }).populate('company');
  
  console.log('Current recruiters and their companies:');
  for (const r of recruiters) {
    console.log('- ' + r.email + ' -> Company: ' + (r.company ? r.company.name : 'NO COMPANY'));
  }

  // Get all jobs
  const jobs = await Job.find({});
  console.log('\nCurrent job assignments:');
  for (const job of jobs) {
    const poster = await User.findById(job.postedBy);
    console.log('- ' + job.title + ' (' + job.company + ') -> Posted by: ' + (poster ? poster.email : 'unknown'));
  }

  // Reassign jobs to match company names
  const jobCompanyMap = {
    'Tech Solutions Inc': ['Full Stack Developer', 'Mobile App Developer'],
    'Global Services Ltd': ['Senior JavaScript Developer', 'Python Backend Engineer'],
    'Startup Hub': ['Business Analyst', 'Project Manager']
  };

  for (const companyName of Object.keys(jobCompanyMap)) {
    const company = await Company.findOne({ name: companyName });
    if (!company) {
      console.log('\nCompany not found: ' + companyName);
      continue;
    }
    
    const recruiter = await User.findOne({ company: company._id });
    if (!recruiter) {
      console.log('\nNo recruiter found for company: ' + companyName);
      continue;
    }

    console.log('\nAssigning jobs for ' + companyName + ' to recruiter: ' + recruiter.email);
    
    const titles = jobCompanyMap[companyName];
    for (const title of titles) {
      await Job.findOneAndUpdate(
        { title: title },
        { 
          postedBy: recruiter._id,
          company: companyName
        }
      );
      console.log('  - Updated: ' + title);
    }
  }

  console.log('\n=== Job assignments fixed! ===\n');

  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');
  process.exit(0);
});


