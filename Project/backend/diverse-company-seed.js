const mongoose = require('mongoose');
const User = require('./models/User');
const Company = require('./models/Company');

mongoose.connect('mongodb://localhost:27017/jobportal')
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Use existing recruiter
    const recruiter = await User.findOne({ role: 'recruiter' });
    if (!recruiter) {
      console.log('No recruiter found. Run simple-company-seed first.');
      mongoose.connection.close();
      return;
    }

    // Clear existing companies
    await Company.deleteMany({});
    console.log('Cleared companies');

    const diverseCompanies = [
      { name: 'Google', industry: 'Technology', location: 'Bangalore', size: '1000+', description: 'Global tech leader in search, cloud, AI.' },
      { name: 'Microsoft', industry: 'Technology', location: 'Hyderabad', size: '1000+', description: 'Software giant with Azure, Office, Windows.' },
      { name: 'Amazon', industry: 'E-commerce', location: 'Mumbai', size: '1000+', description: 'Worlds largest online retailer and AWS cloud.' },
      { name: 'Tata Consultancy Services', industry: 'Consulting', location: 'Mumbai', size: '1000+', description: 'Indias largest IT services company.' },
      { name: 'Infosys', industry: 'Technology', location: 'Bangalore', size: '1000+', description: 'Global leader in next-gen digital services.' },
      { name: 'Wipro', industry: 'Technology', location: 'Bangalore', size: '1000+', description: 'Digital transformation and consulting services.' },
      { name: 'HDFC Bank', industry: 'Finance', location: 'Mumbai', size: '1000+', description: 'Indias largest private sector bank.' },
      { name: 'ICICI Bank', industry: 'Finance', location: 'Mumbai', size: '1000+', description: 'Leading private bank with digital banking focus.' },
      { name: 'Apollo Hospitals', industry: 'Healthcare', location: 'Chennai', size: '501-1000', description: 'Indias largest healthcare chain.' },
      { name: 'Flipkart', industry: 'E-commerce', location: 'Bangalore', size: '501-1000', description: 'Walmart-owned e-commerce platform.' },
      { name: 'Paytm', industry: 'Fintech', location: 'Noida', size: '201-500', description: 'Digital payments and financial services.' },
      { name: 'Zomato', industry: 'Food Tech', location: 'Gurgaon', size: '201-500', description: 'Food delivery and restaurant discovery.' },
      { name: 'Swiggy', industry: 'Food Tech', location: 'Bangalore', size: '201-500', description: 'Food delivery and quick commerce.' },
      { name: 'Ola', industry: 'Mobility', location: 'Bangalore', size: '501-1000', description: 'Ride-hailing and electric mobility.' },
      { name: 'PhonePe', industry: 'Fintech', location: 'Bangalore', size: '201-500', description: 'UPI payments and financial services.' },
      { name: 'Nykaa', industry: 'E-commerce', location: 'Mumbai', size: '51-200', description: 'Beauty and fashion e-commerce.' },
      { name: 'Cred', industry: 'Fintech', location: 'Bangalore', size: '11-50', description: 'Credit card payments and rewards.' },
      { name: 'Postman', industry: 'Technology', location: 'Bangalore', size: '51-200', description: 'API development platform.' },
      { name: 'Freshworks', industry: 'Technology', location: 'Chennai', size: '501-1000', description: 'Customer engagement software.' },
      { name: 'Chargebee', industry: 'Fintech', location: 'Chennai', size: '201-500', description: 'Subscription billing platform.' },
      { name: 'Dream11', industry: 'Gaming', location: 'Mumbai', size: '201-500', description: 'Fantasy sports platform.' },
      { name: 'Unacademy', industry: 'EdTech', location: 'Bangalore', size: '201-500', description: 'Online learning platform.' },
      { name: 'BYJUs', industry: 'EdTech', location: 'Bangalore', size: '501-1000', description: 'Online learning programs.' },
      { name: 'UpGrad', industry: 'EdTech', location: 'Mumbai', size: '51-200', description: 'Online higher education.' },
      { name: 'Groww', industry: 'Fintech', location: 'Bangalore', size: '51-200', description: 'Investment and trading app.' },
      // Add more as needed up to 50
    ];

    const companiesData = diverseCompanies.map(c => ({
      ...c,
      createdBy: recruiter._id,
      founded: 2000 + Math.floor(Math.random() * 25)
    }));

    const created = await Company.insertMany(companiesData);
    console.log(`✅ Seeded ${created.length} diverse real companies!`);
    console.log('Total companies:', await Company.countDocuments());
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('Error:', err);
    mongoose.connection.close();
  });

