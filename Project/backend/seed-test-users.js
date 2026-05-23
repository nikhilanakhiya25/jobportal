// Simple seed script to create test users with pre-hashed passwords
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

async function seedUsers() {
  try {
    await mongoose.connect('mongodb://localhost:27017/jobportal');
    console.log('Connected to MongoDB');

    // Delete existing test users
    await User.deleteMany({ 
      email: { $in: [
        'admin@test.com',
        'recruiter@test.com',
        'jobseeker@test.com',
        'admin@jobportal.com',
        'hr@google.com',
        'alex.smith@email.com'
      ]}
    });
    console.log('Deleted existing test users');

    // Hash passwords explicitly
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('123456', salt);

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@test.com',
      password: hashedPassword,
      role: 'admin',
      accountStatus: 'active',
      skills: ['management', 'analytics']
    });
    console.log('Created admin:', admin.email);

    // Create recruiter user
    const recruiter = await User.create({
      name: 'Recruiter User',
      email: 'recruiter@test.com',
      password: hashedPassword,
      role: 'recruiter',
      accountStatus: 'active',
      skills: ['recruiting', 'hr']
    });
    console.log('Created recruiter:', recruiter.email);

    // Create job seeker user
    const jobseeker = await User.create({
      name: 'Job Seeker',
      email: 'jobseeker@test.com',
      password: hashedPassword,
      role: 'jobseeker',
      accountStatus: 'active',
      skills: ['javascript', 'react', 'node.js']
    });
    console.log('Created job seeker:', jobseeker.email);

    console.log('\n✅ Test Credentials Created:');
    console.log('Admin: admin@test.com / 123456');
    console.log('Recruiter: recruiter@test.com / 123456');
    console.log('Job Seeker: jobseeker@test.com / 123456');

    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

seedUsers();

