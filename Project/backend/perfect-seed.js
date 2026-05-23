const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Company = require('./models/Company');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/jobportal');

async function perfectSeed() {
  try {
    console.log('🔄 Starting perfect seed...');

    // Clear companies
    await Company.deleteMany({});
    console.log('🧹 Cleared companies');

    // Create recruiter if not exists
    let recruiter = await User.findOne({ role: 'recruiter' });
    if (!recruiter) {
      recruiter = new User({
        name: 'Test Recruiter',
        email: 'recruiter@test.com',
        password: await require('bcrypt').hash('123456', 10),
        role: 'recruiter'
      });
      await recruiter.save();
      console.log('✅ Created recruiter');
    }

    const industries = ['Technology', 'Finance', 'Healthcare', 'E-commerce', 'Consulting'];
    const sizes = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'];
    const locations = ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai'];

    const companies = [];
    for (let i = 1; i <= 50; i++) {
      companies.push({
        name: `TechCorp ${i}`,
        description: `Leading tech company providing innovative solutions for modern businesses. Serving clients worldwide with cutting-edge technology.`,
        industry: industries[Math.floor(Math.random() * industries.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        size: sizes[Math.floor(Math.random() * sizes.length)],
        founded: 2015 + Math.floor(Math.random() * 8),
        createdBy: recruiter._id
      });
    }

    await Company.insertMany(companies);
    console.log(`✅ Seeded ${companies.length} perfect companies!`);

    console.log('\n🎉 SUCCESS! API now has data at http://localhost:5000/api/company');
    console.log('Start backend: cd backend && npm start');
    console.log('Start frontend: cd frontend && npm start');
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

perfectSeed();
