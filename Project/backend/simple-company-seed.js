const mongoose = require('mongoose');
const User = require('./models/User');
const Company = require('./models/Company');

mongoose.connect('mongodb://localhost:27017/jobportal')
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Create or find recruiter
    let recruiter = await User.findOne({ email: 'recruiter@test.com', role: 'recruiter' });
    if (!recruiter) {
      recruiter = new User({
        name: 'Test Recruiter',
        email: 'recruiter@test.com',
        password: 'recruiter123', // Will be hashed by auth middleware if needed
        role: 'recruiter',
        accountStatus: 'active'
      });
      await recruiter.save();
      console.log('Created recruiter');
    }

    // Clear old companies
    await Company.deleteMany({});
    console.log('Cleared old companies');

    // Create 50 companies
    const companiesData = [];
    const industries = ['Technology', 'Finance', 'Healthcare', 'E-commerce', 'Consulting'];
    const locations = ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai'];
    const sizes = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'];

    for (let i = 1; i <= 50; i++) {
      companiesData.push({
        name: `TechCorp ${i}`,
        description: `Leading company in ${industries[Math.floor(Math.random() * industries.length)]} industry providing innovative solutions. Located in ${locations[Math.floor(Math.random() * locations.length)]}. Company size: ${sizes[Math.floor(Math.random() * sizes.length)]}.`,
        industry: industries[Math.floor(Math.random() * industries.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        size: sizes[Math.floor(Math.random() * sizes.length)],
        founded: 2010 + (i % 10),
        createdBy: recruiter._id
      });
    }

    const createdCompanies = await Company.insertMany(companiesData);
    console.log(`✅ Seeded ${createdCompanies.length} companies successfully!`);

    // Verify count
    const count = await Company.countDocuments();
    console.log(`Total companies now: ${count}`);

    mongoose.connection.close();
  })
  .catch(err => {
    console.error('Error:', err);
    mongoose.connection.close();
  });

