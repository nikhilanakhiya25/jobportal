const mongoose = require('mongoose');
const Company = require('./models/Company');
const User = require('./models/User');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/jobportal');

async function fixSeed() {
  try {
    const recruiter = await User.findOne({ email: 'recruiter@test.com' });
    if (!recruiter) {
      console.log('Recruiter not found, creating test recruiter');
      // Create recruiter if not exists
      const testRecruiter = new User({
        name: 'Test Recruiter',
        email: 'recruiter@test.com',
        password: '123456',
        role: 'recruiter'
      });
      await testRecruiter.save();
      console.log('Created test recruiter');
    } else {
      console.log('Recruiter found');
    }

    // Clear existing companies
    await Company.deleteMany({});
    console.log('Cleared companies');

    // Create 50 test companies
    const testCompanies = [];
    const industries = ['Technology', 'Finance', 'Healthcare', 'E-commerce'];
    const sizes = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'];
    const locations = ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai'];

    for (let i = 1; i <= 50; i++) {
      testCompanies.push({
        name: `TechCorp ${i}`,
        description: `Leading company in innovative technology solutions with ${i * 10} employees.`,
        industry: industries[Math.floor(Math.random() * industries.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        size: sizes[Math.floor(Math.random() * sizes.length)],
        founded: 2010 + Math.floor(Math.random() * 10),
        createdBy: recruiter._id || 'recruiter@test.com'  // fallback
      });
    }

    const companies = await Company.insertMany(testCompanies);
    console.log(`✅ Created ${companies.length} companies!`);

    mongoose.connection.close();
  } catch (error) {
    console.error('Error:', error);
    mongoose.connection.close();
  }
}

fixSeed();
