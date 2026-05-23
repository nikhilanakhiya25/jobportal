const mongoose = require('mongoose');
const Company = require('./models/Company');

mongoose.connect('mongodb://localhost:27017/jobportal')
  .then(async () => {
    const count = await Company.countDocuments();
    console.log(`Total companies: ${count}`);
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB error:', err);
    process.exit(1);
  });

