const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Company = require('./models/Company');
const Job = require('./models/Job');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/jobportal');

async function seedMassiveData() {
  try {
    console.log('🚀 MASSIVE SEED: 500+ Companies + 500+ Jobs');

    // Get recruiter
    const recruiter = await User.findOne({ role: 'recruiter' });
    if (!recruiter) {
      throw new Error('Run seed-full-large.js first!');
    }

    const industries = ['Technology', 'Finance', 'Healthcare', 'E-commerce', 'Consulting', 'Manufacturing', 'Retail', 'Education', 'Automotive', 'Energy', 'Telecom', 'Pharma', 'Logistics', 'Media', 'Real Estate', 'Gaming', 'Biotech', 'FMCG', 'IT Services', 'Startups'];
    const locations = ['Bangalore', 'Hyderabad', 'Mumbai', 'Pune', 'Chennai', 'Delhi', 'Noida', 'Gurgaon', 'Ahmedabad', 'Kolkata', 'Chandigarh', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Vadodara', 'Surat', 'Indore', 'Bhopal', 'Visakhapatnam', 'Vijayawada', 'Kochi', 'Thiruvananthapuram', 'Coimbatore', 'Madurai'];
    const sizeOptions = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'];

    // Company name generators for 500+
    const prefixes = ['Tech', 'Fin', 'Health', 'Ecom', 'Consult', 'Manuf', 'Retail', 'Edu', 'Auto', 'Energy', 'Tele', 'Pharma', 'Logi', 'Media', 'RealEs', 'Game', 'Bio', 'FMCG', 'ITServ', 'Start'];
    const suffixes = ['Solutions', 'Tech', 'Labs', 'Systems', 'Group', 'Corp', 'Ventures', 'Innovations', 'Dynamics', 'Networks', 'Global', 'India', 'Express', 'Pro', 'Hub', 'NexGen', 'Digital', 'Smart', 'Future', 'Next'];

    const companiesData = [];
    for (let i = 0; i < 500; i++) {
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
      const name = `${prefix}${Math.floor(Math.random() * 1000)}${suffix}`;
      companiesData.push({
        name,
        description: `${name} - Leading provider of cutting-edge technology and business solutions serving global clients.`,
        industry: industries[Math.floor(Math.random() * industries.length)],
        website: `https://${name.toLowerCase().replace(/[^a-z]/g, '')}.com`,
        location: locations[Math.floor(Math.random() * locations.length)],
        size: sizeOptions[Math.floor(Math.random() * sizeOptions.length)],
        createdBy: recruiter._id,
        founded: 1980 + Math.floor(Math.random() * 44)
      });
    }

    console.log(`📦 Seeding 500 companies...`);
    const companies = await Company.insertMany(companiesData);
    console.log(`✅ ${companies.length} companies added`);

    // 500 jobs with detailed requirements
    const skills = ['JavaScript(ES6+)', 'React(16+)', 'Node.js(18+)', 'Python(3.8+)', 'Java(Spring Boot)', 'AWS Certified', 'Docker/Kubernetes', 'MongoDB/PostgreSQL', 'Redis', 'GraphQL', 'TypeScript', 'Next.js', 'Vue.js', 'Angular', 'Flutter', 'React Native', 'Data Science(Pandas)', 'Machine Learning(TensorFlow)', 'Selenium/Appium', 'Jenkins/CI-CD', 'Agile/Scrum', 'Microservices', 'Serverless', 'Cybersecurity(CISSP)', 'Blockchain(Solidity)'];
    const expLevels = ['0-1 years', '1-3 years', '3-5 years', '5+ years'];
    const jobTypes = ['Software Engineer', 'Senior Frontend Developer', 'Backend Developer (Node.js)', 'Full Stack Engineer', 'DevOps Engineer', 'Cloud Architect (AWS)', 'Data Scientist', 'ML Engineer', 'QA Automation Engineer', 'Product Manager', 'UI/UX Designer (Figma)', 'Mobile App Developer (Flutter)', 'Blockchain Developer', 'Cybersecurity Analyst', 'Solutions Architect'];

    const jobsData = [];
    for (let i = 0; i < 500; i++) {
      const company = companies[i % companies.length];
      const jobSkills = [];
      for (let j = 0; j < 6 + Math.floor(Math.random() * 5); j++) {
        jobSkills.push(skills[Math.floor(Math.random() * skills.length)]);
      }
      jobsData.push({
        title: `${jobTypes[Math.floor(Math.random() * jobTypes.length)]}`,
        description: `High-impact role at ${company.name}. Work on scalable systems with ${jobSkills.slice(0,3).join(', ')} and more. Competitive salary and growth opportunities.`,
        skillsRequired: [...new Set(jobSkills)], // Unique
        experience: expLevels[Math.floor(Math.random() * expLevels.length)],
        salary: `${8 + Math.floor(Math.random() * 25)} - ${25 + Math.floor(Math.random() * 30)} LPA`,
        company: company.name,
        location: company.location,
        postedBy: recruiter._id,
        approvalStatus: 'approved',
        isPremium: Math.random() > 0.6
      });
    }

    console.log(`💼 Seeding 500 jobs with detailed requirements...`);
    const jobs = await Job.insertMany(jobsData);
    console.log(`✅ ${jobs.length} jobs added`);

    // Connect
    console.log('🔗 Linking...');
    for (let company of companies.slice(0, 100)) { // First 100 companies get jobs
      const companyJobs = jobs.filter(j => j.company === company.name).slice(0, 25);
      company.jobs = companyJobs.map(j => j._id);
      await company.save();
    }
    console.log('✅ Connected!');

    console.log(`\n🎊 MASSIVE COMPLETE: 500 COMPANIES + 500 JOBS with requirements!`);
    console.log('Refresh frontend (localhost:3000) to see.');
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedMassiveData();

