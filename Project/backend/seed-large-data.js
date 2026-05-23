const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Company = require('./models/Company');
const Job = require('./models/Job');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/jobportal');

async function seedLargeData() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    
    // Find recruiter user
    const recruiter = await User.findOne({ email: 'recruiter@test.com' });
    if (!recruiter) {
      throw new Error('Recruiter user not found! Run seed.js first.');
    }
    console.log(`✅ Recruiter found: ${recruiter.name} (${recruiter._id})`);

    // Delete existing test data (keep only admin/jobseeker)
    await Job.deleteMany({ company: { $nin: ['TCS', 'Infosys', 'Wipro'] } });
    await Company.deleteMany({ name: { $nin: ['TCS', 'Infosys', 'Wipro'] } });
    console.log('🧹 Cleared old test companies/jobs');

    const industries = ['Technology', 'Finance', 'Healthcare', 'E-commerce', 'Consulting', 'Manufacturing', 'Retail', 'Education', 'Automotive', 'Energy'];
    const locations = ['Bangalore', 'Hyderabad', 'Mumbai', 'Pune', 'Chennai', 'Delhi', 'Noida', 'Gurgaon', 'Ahmedabad', 'Kochi'];

    // 200+ companies data (realistic Indian companies with valid schema)
    const companiesData = [];
    const companyNames = [
      'TCS', 'Infosys', 'Wipro', 'HCL Tech', 'Tech Mahindra', 'Cognizant', 'Accenture', 'IBM India', 'Capgemini', 'LTIMindtree',
      'Tata Elxsi', 'Mphasis', 'L&T Tech', 'Hexaware', 'Cyient', 'Sonata Software', 'NIIT Tech', 'Persistent', 'Zensar', 'Birlasoft',
      'Syntel', 'Polaris', 'Intellect', 'Kernex', 'Newgen', 'Mastek', 'Nagarro', 'Kellton', 'Happiest Minds', 'Mindtree',
      'Oracle Financial', 'SAP Labs', 'Salesforce India', 'Adobe India', 'Microsoft India', 'Google India', 'Amazon India', 'Flipkart', 'Paytm', 'PhonePe',
      'Swiggy', 'Zomato', 'Ola', 'Uber India', 'MakeMyTrip', 'Cleartrip', 'Goibibo', 'Bajaj Finserv', 'HDFC Bank', 'ICICI Bank',
      'SBI', 'Axis Bank', 'Kotak Mahindra', 'IndusInd Bank', 'Yes Bank', 'Bandhan Bank', 'Apollo Hospitals', 'Fortis', 'Max Healthcare',
      'Manipal Hospitals', 'Narayana Health', 'Aster DM', 'Mankind Pharma', 'Dr Reddys', 'Sun Pharma', 'Cipla', 'Lupin', 'Aurobindo', 'Cadila',
      'Reliance Retail', 'Future Group', 'Aditya Birla Retail', 'Titan Company', 'Trent', 'V-Mart', 'Reliance Jio', 'Bharti Airtel',
      'Vodafone Idea', 'BSNL', 'Tata Motors', 'Mahindra', 'Maruti Suzuki', 'Hero MotoCorp', 'Bajaj Auto', 'TVS Motor', 'Eicher Motors',
      'ONGC', 'Reliance Industries', 'IOCL', 'BPCL', 'HPCL', 'NTPC', 'Power Grid', 'Tata Power', 'Adani Power', 'JSW Energy'
    ];
    // Extend to 200+
    for (let i = 0; i < 160; i++) {
      companyNames.push(`TechCorp ${i+1}`);
      companyNames.push(`FinServ ${i+1}`);
      companyNames.push(`HealthInc ${i+1}`);
    }

    for (let i = 0; i < 200; i++) {
      const name = companyNames[i];
      companiesData.push({
        name,
        description: `${name} is a leading company in innovative solutions.`,
        industry: industries[Math.floor(Math.random() * industries.length)],
        website: `https://${name.toLowerCase().replace(/ /g, '')}.com`,
        location: locations[Math.floor(Math.random() * locations.length)],
        size: ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'][Math.floor(Math.random() * 6)],
        createdBy: recruiter._id,
        founded: 2000 + Math.floor(Math.random() * 24)
      });
    }

    console.log(`📦 Creating ${companiesData.length} companies...`);
    const companies = await Company.insertMany(companiesData);
    console.log(`✅ Created ${companies.length} companies`);

    // Generate 50+ jobs connected to companies
    const skillsList = ['JavaScript', 'React', 'Node.js', 'Python', 'Java', 'AWS', 'Docker', 'MongoDB', 'SQL', 'DevOps', 'UI/UX', 'Data Science', 'ML', 'Testing', 'QA'];
    const experienceLevels = ['0-1 years', '1-3 years', '3-5 years', '5+ years'];
    const jobTitles = ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'DevOps Engineer', 'Data Analyst', 'QA Engineer', 'Product Manager', 'UI/UX Designer', 'Mobile Developer'];

    const jobsData = [];
    for (let i = 0; i < 100; i++) { // 100+ jobs
      const company = companies[Math.floor(Math.random() * companies.length)];
      jobsData.push({
        title: `${jobTitles[Math.floor(Math.random() * jobTitles.length)]} - ${company.name}`,
        description: `Exciting opportunity at ${company.name} for experienced ${jobTitles[Math.floor(Math.random() * jobTitles.length)]}.`,
        skillsRequired: Array.from({length: 4 + Math.floor(Math.random() * 4)}, () => skillsList[Math.floor(Math.random() * skillsList.length)]),
        experience: experienceLevels[Math.floor(Math.random() * experienceLevels.length)],
        salary: `${5 + Math.floor(Math.random() * 20)} LPA`,
        company: company.name,
        location: company.location,
        postedBy: recruiter._id,
        approvalStatus: 'approved', // Direct approve for testing
        isPremium: Math.random() > 0.8
      });
    }

    console.log(`💼 Creating ${jobsData.length} jobs...`);
    const jobs = await Job.insertMany(jobsData);
    console.log(`✅ Created ${jobs.length} jobs`);

    // Connect jobs to companies
    console.log('🔗 Linking jobs to companies...');
    for (let company of companies) {
      const companyJobs = jobs.filter(j => j.company === company.name).slice(0, 10); // Max 10 per company
      if (companyJobs.length > 0) {
        company.jobs = companyJobs.map(j => j._id);
        await company.save();
      }
    }
    console.log('✅ All companies/jobs connected!');

    console.log('\n🎉 SUCCESS! 200+ companies, 100+ jobs seeded and connected.');
    console.log('Restart backend server to see updates.');
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedLargeData();

