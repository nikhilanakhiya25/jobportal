const mongoose = require('mongoose');
require('dotenv').config();
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Company = require('./models/Company');
const Job = require('./models/Job');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/jobportal');

async function seedFullLargeData() {
  try {
    console.log('🔄 MongoDB connecting...');

    // Ensure test users exist
    let admin = await User.findOne({ email: 'admin@test.com' });
    if (!admin) {
      const hashed = await bcrypt.hash('admin123', 10);
      admin = await User.create({
        name: 'Admin',
        email: 'admin@test.com',
        password: hashed,
        role: 'admin'
      });
    }

    let recruiter = await User.findOne({ role: 'recruiter' });
    if (!recruiter) {
      const hashed = await bcrypt.hash('recruiter123', 10);
      recruiter = await User.create({
        name: 'Test Recruiter',
        email: 'recruiter@test.com',
        password: hashed,
        role: 'recruiter',
        skills: ['Hiring', 'Recruitment']
      });
    }

    let jobseeker = await User.findOne({ role: 'jobseeker' });
    if (!jobseeker) {
      const hashed = await bcrypt.hash('jobseeker123', 10);
      jobseeker = await User.create({
        name: 'Test Jobseeker',
        email: 'jobseeker@test.com',
        password: hashed,
        role: 'jobseeker',
        skills: ['JavaScript', 'React', 'Node.js']
      });
    }

    console.log(`✅ Users ready: Admin(${admin._id}), Recruiter(${recruiter._id}), Jobseeker(${jobseeker._id})`);

    // Clear test data
    await Company.deleteMany({});
    await Job.deleteMany({});

    const industries = ['Technology', 'Finance', 'Healthcare', 'E-commerce', 'Consulting', 'Manufacturing', 'Retail', 'Education', 'Automotive', 'Energy', 'Telecom', 'Pharma', 'Logistics', 'Media', 'Real Estate'];
    const locations = ['Bangalore', 'Hyderabad', 'Mumbai', 'Pune', 'Chennai', 'Delhi NCR', 'Noida', 'Gurgaon', 'Ahmedabad', 'Jaipur', 'Kochi', 'Indore', 'Lucknow', 'Visakhapatnam', 'Coimbatore'];
    const sizeOptions = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'];

    // 250 companies
    const companyNames = [
      'TCS', 'Infosys', 'Wipro', 'HCL Technologies', 'Tech Mahindra', 'Cognizant', 'Accenture India', 'IBM India', 'Capgemini', 'LTIMindtree',
      'Tata Elxsi', 'MphasiS', 'L&T Technology Services', 'Hexaware Technologies', 'Cyient', 'Sonata Software', 'NIIT Technologies', 'Persistent Systems', 'Zensar Technologies', 'Birlasoft',
      'Oracle Financial Services', 'SAP Labs India', 'Salesforce India', 'Adobe India', 'Microsoft India', 'Google India', 'Amazon India', 'Meta India', 'Flipkart', 'Paytm',
      'PhonePe', 'Swiggy', 'Zomato', 'Ola', 'Uber India', 'BigBasket', 'Blinkit', 'Nykaa', 'Myntra', 'Meesho',
      'HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra Bank', 'IndusInd Bank', 'Yes Bank', 'Bandhan Bank', 'RBL Bank', 'Federal Bank',
      'Apollo Hospitals', 'Fortis Healthcare', 'Max Healthcare', 'Manipal Hospitals', 'Narayana Health', 'Aster DM Healthcare', 'Medanta', 'Kokilaben Hospital', 'Care Hospitals', 'Kauvery Hospital',
      'Reliance Retail', 'Future Retail', 'Aditya Birla Retail', 'Titan Company', 'Trent Ltd', 'V-Mart Retail', 'Spencers Retail', 'More Retail', 'DMart', 'Big Bazaar',
      'Tata Motors', 'Mahindra & Mahindra', 'Maruti Suzuki', 'Hero MotoCorp', 'Bajaj Auto', 'TVS Motor Company', 'Eicher Motors', 'Ashok Leyland', 'Force Motors', 'SML Isuzu',
      'Reliance Industries', 'ONGC', 'Indian Oil', 'BPCL', 'HPCL', 'NTPC', 'Power Grid Corporation', 'Tata Power', 'Adani Power', 'JSW Energy',
      // Add more...
    ];
    // Generate more to 250
    for (let i = 0; i < 200; i++) {
      companyNames.push(`Innovatech ${i+1}`);
      companyNames.push(`GrowEasy ${i+1}`);
    }

    const companiesData = companyNames.slice(0, 250).map(name => ({
      name,
      description: `${name} is a dynamic company delivering cutting-edge solutions across industries.`,
      industry: industries[Math.floor(Math.random() * industries.length)],
      website: `https://${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
      location: locations[Math.floor(Math.random() * locations.length)],
      size: sizeOptions[Math.floor(Math.random() * sizeOptions.length)],
      createdBy: recruiter._id,
      founded: 1990 + Math.floor(Math.random() * 34)
    }));

    console.log(`📦 Inserting 250 companies...`);
    const companies = await Company.insertMany(companiesData);
    console.log(`✅ ${companies.length} companies seeded`);

    // 60+ jobs per "category" total 300+
    const skills = ['JavaScript', 'React', 'Node.js', 'Python', 'Java', 'AWS', 'Docker', 'MongoDB', 'SQL', 'PostgreSQL', 'DevOps', 'Kubernetes', 'UI/UX', 'Figma', 'Data Science', 'Machine Learning', 'TensorFlow', 'Testing', 'Selenium', 'QA', 'Product Management', 'Agile', 'Scrum', 'Cybersecurity', 'Blockchain', 'Flutter', 'React Native'];
    const expLevels = ['0-1 years', '1-3 years', '3-5 years', '5+ years'];
    const titles = ['Software Engineer', 'Senior Developer', 'Frontend Engineer', 'Backend Developer', 'Full Stack Developer', 'DevOps Engineer', 'Data Analyst', 'QA Engineer', 'Product Manager', 'UI/UX Designer', 'Mobile App Developer', 'Cloud Architect', 'Data Scientist', 'ML Engineer', 'Cybersecurity Analyst'];

    const jobsData = [];
    for (let i = 0; i < 300; i++) { // 300 jobs
      const company = companies[Math.floor(Math.random() * Math.min(50, companies.length))]; // Use first 50 companies
      jobsData.push({
        title: `${titles[Math.floor(Math.random() * titles.length)]}`,
        description: `Join ${company.name} as ${titles[Math.floor(Math.random() * titles.length)]}. Work on innovative projects with latest tech stack.`,
        skillsRequired: Array.from({length: Math.floor(Math.random() * 3) + 4}, () => skills[Math.floor(Math.random() * skills.length)]),
        experience: expLevels[Math.floor(Math.random() * expLevels.length)],
        salary: `${Math.floor(Math.random() * 15) + 5} - ${Math.floor(Math.random() * 20) + 15} LPA`,
        company: company.name,
        location: company.location,
        postedBy: recruiter._id,
        approvalStatus: 'approved',
        isPremium: Math.random() > 0.7
      });
    }

    console.log(`💼 Inserting 300 jobs...`);
    const jobs = await Job.insertMany(jobsData);
    console.log(`✅ ${jobs.length} jobs seeded`);

    // Link back
    console.log('🔗 Connecting jobs to companies...');
    for (let company of companies) {
      const companyJobs = jobs.filter(j => j.company === company.name).slice(0, 20);
      company.jobs = companyJobs.map(j => j._id);
      await company.save();
    }
    console.log('✅ Linked!');

    console.log(`\n🎉 FULL SEED COMPLETE: ${companies.length} companies + ${jobs.length} jobs connected!`);
    console.log('🔄 Restart backend server or refresh frontend to see data.');
  } catch (error) {
    console.error('❌ Seed error:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedFullLargeData();

