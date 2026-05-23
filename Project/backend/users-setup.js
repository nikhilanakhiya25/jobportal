const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb://localhost:27017/jobportal')
  .then(async () => {
    console.log('🧹 Clearing existing test users...');
    await User.deleteMany({ email: { $regex: /@test.com$/ } });

    const salt = await bcrypt.genSalt(10);

    const users = [
      // Jobseeker users
      { name: 'Job Seeker 1', email: 'jobseeker1@test.com', password: bcrypt.hashSync('123456', salt), role: 'jobseeker', skills: ['React', 'Node.js', 'MongoDB'] },
      { name: 'Job Seeker 2', email: 'jobseeker2@test.com', password: bcrypt.hashSync('123456', salt), role: 'jobseeker', skills: ['Python', 'Django', 'PostgreSQL'] },
      { name: 'Job Seeker 3', email: 'jobseeker3@test.com', password: bcrypt.hashSync('123456', salt), role: 'jobseeker', skills: ['Java', 'Spring', 'MySQL'] },

      // Recruiter users (for companies)
      { name: 'TCS Recruiter', email: 'tcs.recruiter@test.com', password: bcrypt.hashSync('123456', salt), role: 'recruiter' },
      { name: 'Google Recruiter', email: 'google.recruiter@test.com', password: bcrypt.hashSync('123456', salt), role: 'recruiter' },
      { name: 'HDFC Recruiter', email: 'hdfc.recruiter@test.com', password: bcrypt.hashSync('123456', salt), role: 'recruiter' },

      // Global test user (jobseeker + recruiter access)
      { name: 'Global Test User', email: 'global@test.com', password: bcrypt.hashSync('global123', salt), role: 'jobseeker' },
      
      // Admin
      { name: 'Admin User', email: 'admin@test.com', password: bcrypt.hashSync('admin123', salt), role: 'admin' }
    ];

    const createdUsers = await User.insertMany(users);
    console.log('✅ Created test users:');
    createdUsers.forEach(user => {
      console.log(`- ${user.name}: ${user.email} (${user.role}) - Pass: ${user.role === 'jobseeker' ? '123456' : user.role === 'admin' ? 'admin123' : user.role === 'global' ? 'global123' : '123456'}`);
    });
    console.log('\n🚀 Login at http://localhost:3000/login');
    mongoose.connection.close();
  })
  .catch(err => console.error('Error:', err));

