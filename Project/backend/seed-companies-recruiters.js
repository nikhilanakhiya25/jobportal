// Seed script to create companies with recruiters
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Company = require('./models/Company');
const Job = require('./models/Job');

async function seedCompaniesAndRecruiters() {
  try {
    await mongoose.connect('mongodb://localhost:27017/jobportal');
    console.log('Connected to MongoDB');

    // Create companies and their recruiters
    const companiesData = [
      {
        name: 'Tech Solutions Inc',
        description: 'Leading software development company',
        industry: 'Technology',
        website: 'https://techsolutions.com',
        location: 'San Francisco, CA',
        size: '201-500',
        founded: 2010,
        recruiter: { email: 'tech@company.com', name: 'Tech Recruiter', password: '123456' }
      },
      {
        name: 'Global Services Ltd',
        description: 'International consulting services',
        industry: 'Consulting',
        website: 'https://globalservices.com',
        location: 'New York, NY',
        size: '501-1000',
        founded: 2005,
        recruiter: { email: 'global@company.com', name: 'Global Recruiter', password: '123456' }
      },
      {
        name: 'Startup Hub',
        description: 'Fast-growing startup ecosystem',
        industry: 'Technology',
        website: 'https://startuphub.com',
        location: 'Austin, TX',
        size: '51-200',
        founded: 2018,
        recruiter: { email: 'startup@company.com', name: 'Startup Recruiter', password: '123456' }
      }
    ];

    for (const companyData of companiesData) {
      const { recruiter, ...companyInfo } = companyData;
      
      // Check if recruiter already exists
      let recruiterUser = await User.findOne({ email: recruiter.email });
      
      if (!recruiterUser) {
        // Create recruiter user
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(recruiter.password, salt);
        
        recruiterUser = await User.create({
          name: recruiter.name,
          email: recruiter.email,
          password: hashedPassword,
          role: 'recruiter',
          accountStatus: 'active'
        });
        console.log('Created recruiter: ' + recruiter.email);
      }

      // Check if company already exists
      let company = await Company.findOne({ name: companyInfo.name });
      
      if (!company) {
        // Create company
        company = await Company.create({
          ...companyInfo,
          createdBy: recruiterUser._id
        });
        console.log('Created company: ' + company.name);

        // Link company to recruiter
        await User.findByIdAndUpdate(recruiterUser._id, { company: company._id });
      } else {
        // Update company with recruiter
        company.createdBy = recruiterUser._id;
        await company.save();
        await User.findByIdAndUpdate(recruiterUser._id, { company: company._id });
      }
    }

    console.log('\nCompanies and Recruiters Created!');
    console.log('\nTest Credentials:');
    console.log('Tech Solutions Inc: tech@company.com / 123456');
    console.log('Global Services Ltd: global@company.com / 123456');
    console.log('Startup Hub: startup@company.com / 123456');

    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

seedCompaniesAndRecruiters();


