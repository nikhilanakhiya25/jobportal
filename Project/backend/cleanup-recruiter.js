
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/jobportal').then(async () => {
  const User = require('./models/User');
  
  // Remove old test recruiter without company
  await User.deleteOne({ email: 'recruiter@test.com' });
  console.log('Removed recruiter@test.com');
  
  await mongoose.disconnect();
  console.log('Done');
  process.exit(0);
});

