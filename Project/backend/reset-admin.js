// Reset admin password
const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb://localhost:27017/jobportal')
  .then(async () => {
    const admin = await User.findOne({ role: 'admin' });
    if (admin) {
      admin.password = 'admin123';
      await admin.save();
      console.log('Admin password reset to: admin123');
    } else {
      console.log('No admin found');
    }
    mongoose.disconnect();
  })
  .catch(err => console.error(err));
