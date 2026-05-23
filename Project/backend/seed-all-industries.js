// Comprehensive seed data for all industries
// Run with: node seed-all-industries.js

const mongoose = require('mongoose');
const User = require('./models/User');
const Job = require('./models/Job');
const Company = require('./models/Company');

// Connect to MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/jobportal';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// All Industries Data
const companies = [
  // ==================== TECHNOLOGY ====================
  { name: 'Google', industry: 'Technology', size: '10000+', location: 'Bangalore, Karnataka', description: 'A multinational technology company specializing in Internet-related services and products.' },
  { name: 'Microsoft', industry: 'Technology', size: '10000+', location: 'Hyderabad, Telangana', description: 'A global technology corporation that develops, manufactures, licenses, supports, and sells computer software.' },
  { name: 'Amazon', industry: 'Technology', size: '10000+', location: 'Bangalore, Karnataka', description: 'An American multinational technology company focusing on e-commerce, cloud computing, and AI.' },
  { name: 'Apple', industry: 'Technology', size: '10000+', location: 'Bangalore, Karnataka', description: 'A leading technology company that designs, develops, and sells consumer electronics.' },
  { name: 'Meta', industry: 'Technology', size: '10000+', location: 'Hyderabad, Telangana', description: 'A technology company focused on building products that help people connect and share.' },
  { name: 'Adobe', industry: 'Technology', size: '5000-10000', location: 'Noida, Uttar Pradesh', description: 'A global leader in digital media and digital marketing solutions.' },
  { name: 'IBM', industry: 'Technology', size: '10000+', location: 'Pune, Maharashtra', description: 'A global leader in technology and consulting services.' },
  { name: 'Intel', industry: 'Technology', size: '10000+', location: 'Bangalore, Karnataka', description: 'A leading manufacturer of computer chips and technology solutions.' },
  { name: 'Cisco Systems', industry: 'Technology', size: '10000+', location: 'Bangalore, Karnataka', description: 'A global leader in networking and IT infrastructure.' },
  { name: 'NVIDIA', industry: 'Technology', size: '5000-10000', location: 'Bangalore, Karnataka', description: 'A leader in AI computing and graphics processing technology.' },
  { name: 'Salesforce', industry: 'Technology', size: '5000-10000', location: 'Hyderabad, Telangana', description: 'A global leader in cloud-based software and CRM solutions.' },
  { name: 'Oracle', industry: 'Technology', size: '10000+', location: 'Bangalore, Karnataka', description: 'A global technology company specializing in database software and cloud solutions.' },
  { name: 'Uber', industry: 'Technology', size: '5000-10000', location: 'Hyderabad, Telangana', description: 'A global technology company connecting riders and drivers.' },
  { name: 'Freshworks', industry: 'Technology', size: '1000-5000', location: 'Chennai, Tamil Nadu', description: 'A leading SaaS products company.' },
  { name: 'Zoho', industry: 'Technology', size: '5000-10000', location: 'Chennai, Tamil Nadu', description: 'A leading business software and productivity suite provider.' },
  { name: 'InMobi', industry: 'Technology', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'A leading mobile advertising and marketing platform.' },
  { name: 'Flipkart', industry: 'E-commerce', size: '10000+', location: 'Bangalore, Karnataka', description: 'An Indian e-commerce company, owned by Walmart.' },
  { name: 'Myntra', industry: 'E-commerce', size: '5000-10000', location: 'Bangalore, Karnataka', description: 'A leading online fashion and lifestyle retailer in India.' },
  { name: 'Snapdeal', industry: 'E-commerce', size: '1000-5000', location: 'New Delhi', description: 'An Indian e-commerce platform offering a wide range of products.' },
  { name: 'Shopify', industry: 'E-commerce', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'A leading e-commerce platform for businesses.' },
  { name: 'Meesho', industry: 'E-commerce', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'A leading social commerce platform in India.' },
  { name: 'Paytm', industry: 'Fintech', size: '10000+', location: 'Noida, Uttar Pradesh', description: 'A leading digital payments and financial services company in India.' },
  { name: 'PhonePe', industry: 'Fintech', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'A leading digital payments platform in India.' },
  { name: 'Razorpay', industry: 'Fintech', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'A leading online payment gateway in India.' },
  { name: 'Cred', industry: 'Fintech', size: '500-1000', location: 'Bangalore, Karnataka', description: 'A premium credit card bill payments and financial services platform.' },
  { name: 'Upstox', industry: 'Fintech', size: '500-1000', location: 'Mumbai, Maharashtra', description: 'A leading online stock brokerage firm in India.' },
  { name: 'PayPal', industry: 'Fintech', size: '5000-10000', location: 'Chennai, Tamil Nadu', description: 'A leading global online payments company.' },
  { name: 'Visa', industry: 'Fintech', size: '5000-10000', location: 'Bangalore, Karnataka', description: 'A global payments technology company.' },
  { name: 'Stripe', industry: 'Fintech', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'A leading online payment processing platform.' },

  // ==================== IT SERVICES ====================
  { name: 'TCS', industry: 'IT Services', size: '10000+', location: 'Mumbai, Maharashtra', description: 'An Indian multinational information technology services company.' },
  { name: 'Infosys', industry: 'IT Services', size: '10000+', location: 'Bangalore, Karnataka', description: 'A global leader in next-generation digital services and consulting.' },
  { name: 'Wipro', industry: 'IT Services', size: '10000+', location: 'Bangalore, Karnataka', description: 'An Indian multinational corporation providing IT consulting and services.' },
  { name: 'HCL Technologies', industry: 'IT Services', size: '10000+', location: 'Noida, Uttar Pradesh', description: 'An Indian IT services and consulting company.' },
  { name: 'Tech Mahindra', industry: 'IT Services', size: '5000-10000', location: 'Pune, Maharashtra', description: 'A provider of digital transformation and consulting services.' },
  { name: 'L&T Infotech', industry: 'IT Services', size: '5000-10000', location: 'Mumbai, Maharashtra', description: 'A global technology consulting and digital solutions company.' },
  { name: 'Mindtree', industry: 'IT Services', size: '5000-10000', location: 'Bangalore, Karnataka', description: 'A global technology consulting and services company.' },
  { name: 'Persistent Systems', industry: 'IT Services', size: '5000-10000', location: 'Pune, Maharashtra', description: 'A digital engineering and enterprise modernization company.' },
  { name: 'Hexaware', industry: 'IT Services', size: '5000-10000', location: 'Mumbai, Maharashtra', description: 'A global IT and BPM services provider.' },
  { name: 'Mphasis', industry: 'IT Services', size: '5000-10000', location: 'Bangalore, Karnataka', description: 'An IT solutions provider specializing in cloud and cognitive services.' },
  { name: 'Cognizant', industry: 'IT Services', size: '10000+', location: 'Chennai, Tamil Nadu', description: 'A leading IT services and consulting company.' },
  { name: 'Accenture', industry: 'IT Services', size: '10000+', location: 'Bangalore, Karnataka', description: 'A global professional services company.' },
  { name: 'Capgemini', industry: 'IT Services', size: '10000+', location: 'Bangalore, Karnataka', description: 'A global leader in consulting and IT services.' },
  { name: 'Deloitte', industry: 'IT Services', size: '10000+', location: 'Mumbai, Maharashtra', description: 'A global leader in audit, consulting, and financial advisory services.' },

  // ==================== FINANCE ====================
  { name: 'HDFC Bank', industry: 'Finance', size: '10000+', location: 'Mumbai, Maharashtra', description: 'India\'s largest private sector bank.' },
  { name: 'ICICI Bank', industry: 'Finance', size: '10000+', location: 'Mumbai, Maharashtra', description: 'A leading private sector bank in India.' },
  { name: 'Axis Bank', industry: 'Finance', size: '5000-10000', location: 'Mumbai, Maharashtra', description: 'A premier private sector bank in India.' },
  { name: 'Kotak Mahindra', industry: 'Finance', size: '5000-10000', location: 'Mumbai, Maharashtra', description: 'A leading Indian private sector bank and financial services company.' },
  { name: 'Bajaj Finserv', industry: 'Finance', size: '5000-10000', location: 'Pune, Maharashtra', description: 'A leading Indian financial services company.' },
  { name: 'Goldman Sachs', industry: 'Finance', size: '5000-10000', location: 'Bangalore, Karnataka', description: 'A leading global investment banking and securities firm.' },
  { name: 'JPMorgan Chase', industry: 'Finance', size: '10000+', location: 'Mumbai, Maharashtra', description: 'A leading global financial services firm.' },
  { name: 'Morgan Stanley', industry: 'Finance', size: '5000-10000', location: 'Mumbai, Maharashtra', description: 'A leading global financial services firm.' },
  { name: 'Bank of America', industry: 'Finance', size: '10000+', location: 'Gurgaon, Haryana', description: 'A leading global banking and financial services company.' },
  { name: 'Muthoot Finance', industry: 'Finance', size: '5000-10000', location: 'Kochi, Kerala', description: 'India\'s largest gold loan company.' },
  { name: 'Bajaj Finance', industry: 'Finance', size: '5000-10000', location: 'Pune, Maharashtra', description: 'A leading non-banking financial company.' },

  // ==================== HEALTHCARE ====================
  { name: 'Apollo Hospitals', industry: 'Healthcare', size: '10000+', location: 'Chennai, Tamil Nadu', description: 'A leading integrated healthcare services provider in Asia.' },
  { name: 'Fortis Healthcare', industry: 'Healthcare', size: '5000-10000', location: 'Gurgaon, Haryana', description: 'A leading healthcare provider in India.' },
  { name: 'Max Healthcare', industry: 'Healthcare', size: '5000-10000', location: 'New Delhi', description: 'A leading multi-specialty healthcare provider.' },
  { name: 'Narayana Health', industry: 'Healthcare', size: '5000-10000', location: 'Bangalore, Karnataka', description: 'A leading multispecialty healthcare chain in India.' },
  { name: 'Manipal Hospitals', industry: 'Healthcare', size: '5000-10000', location: 'Bangalore, Karnataka', description: 'A leading healthcare provider in India.' },
  { name: 'Medanta', industry: 'Healthcare', size: '1000-5000', location: 'Gurgaon, Haryana', description: 'A leading multi-specialty medical institute.' },
  { name: 'Care Hospitals', industry: 'Healthcare', size: '1000-5000', location: 'Hyderabad, Telangana', description: 'A premier cardiac care hospital in India.' },
  { name: 'HCG Cancer Centre', industry: 'Healthcare', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'A leading cancer care hospital chain.' },
  { name: 'Philips Healthcare', industry: 'Healthcare', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'A leading health technology company.' },
  { name: 'Siemens Healthineers', industry: 'Healthcare', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'A leading medical devices company.' },
  { name: 'Dr. Lal PathLabs', industry: 'Healthcare', size: '1000-5000', location: 'New Delhi', description: 'A leading diagnostic chain in India.' },
  { name: 'Thyrocare', industry: 'Healthcare', size: '500-1000', location: 'Mumbai, Maharashtra', description: 'A leading diagnostic chain in India.' },

  // ==================== MANUFACTURING ====================
  { name: 'Tata Motors', industry: 'Manufacturing', size: '10000+', location: 'Pune, Maharashtra', description: 'India\'s largest automobile manufacturer.' },
  { name: 'Mahindra & Mahindra', industry: 'Manufacturing', size: '10000+', location: 'Mumbai, Maharashtra', description: 'A leading Indian multinational automotive manufacturer.' },
  { name: 'Maruti Suzuki', industry: 'Manufacturing', size: '10000+', location: 'Gurgaon, Haryana', description: 'India\'s leading car manufacturer.' },
  { name: 'Hero MotoCorp', industry: 'Manufacturing', size: '10000+', location: 'Gurgaon, Haryana', description: 'The world\'s largest two-wheeler manufacturer.' },
  { name: 'Bajaj Auto', industry: 'Manufacturing', size: '5000-10000', location: 'Pune, Maharashtra', description: 'A leading two and three-wheeler manufacturer.' },
  { name: 'Ashok Leyland', industry: 'Manufacturing', size: '5000-10000', location: 'Chennai, Tamil Nadu', description: 'A leading commercial vehicle manufacturer.' },
  { name: 'Eicher Motors', industry: 'Manufacturing', size: '1000-5000', location: 'Gurgaon, Haryana', description: 'A leading automotive company manufacturing motorcycles and trucks.' },
  { name: 'Tata Steel', industry: 'Manufacturing', size: '10000+', location: 'Jamshedpur, Jharkhand', description: 'One of the largest steel manufacturers in India.' },
  { name: 'JSW Steel', industry: 'Manufacturing', size: '5000-10000', location: 'Mumbai, Maharashtra', description: 'A leading steel producer in India.' },
  { name: 'L&T', industry: 'Manufacturing', size: '10000+', location: 'Mumbai, Maharashtra', description: 'A leading engineering and construction conglomerate.' },
  { name: 'Bharat Heavy Electricals', industry: 'Manufacturing', size: '10000+', location: 'New Delhi', description: 'A leading power equipment manufacturer.' },
  { name: 'Larsen & Toubro', industry: 'Manufacturing', size: '10000+', location: 'Mumbai, Maharashtra', description: 'An Indian multinational conglomerate.' },
  { name: 'Reliance Industries', industry: 'Manufacturing', size: '10000+', location: 'Mumbai, Maharashtra', description: 'A Fortune 500 company and largest conglomerate in India.' },
  { name: 'Asian Paints', industry: 'Manufacturing', size: '1000-5000', location: 'Mumbai, Maharashtra', description: 'India\'s leading paint company.' },
  { name: 'Ultratech Cement', industry: 'Manufacturing', size: '1000-5000', location: 'Mumbai, Maharashtra', description: 'India\'s largest cement manufacturer.' },

  // ==================== EDUCATION ====================
  { name: 'Byju\'s', industry: 'Education', size: '5000-10000', location: 'Bangalore, Karnataka', description: 'India\'s largest edtech company.' },
  { name: 'Unacademy', industry: 'Education', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'A leading online learning platform.' },
  { name: 'Vedantu', industry: 'Education', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'A leading online tutoring platform.' },
  { name: 'Simplilearn', industry: 'Education', size: '500-1000', location: 'Bangalore, Karnataka', description: 'A leading professional certification training provider.' },
  { name: 'UpGrad', industry: 'Education', size: '500-1000', location: 'Mumbai, Maharashtra', description: 'A leading online higher education platform.' },
  { name: 'Coursera', industry: 'Education', size: '500-1000', location: 'Bangalore, Karnataka', description: 'A leading online learning platform.' },
  { name: 'Udemy', industry: 'Education', size: '500-1000', location: 'Bangalore, Karnataka', description: 'A leading online learning and teaching marketplace.' },
  { name: 'Skill India', industry: 'Education', size: '100-500', location: 'New Delhi', description: 'A skill development initiative by Government of India.' },
  { name: 'Great Learning', industry: 'Education', size: '500-1000', location: 'Gurgaon, Haryana', description: 'A leading online higher education platform.' },
  { name: 'Scaler', industry: 'Education', size: '100-500', location: 'Bangalore, Karnataka', description: 'A tech-focused online learning platform.' },
  { name: 'Physics Wallah', industry: 'Education', size: '1000-5000', location: 'Noida, Uttar Pradesh', description: 'A leading edtech company in India.' },
  { name: 'Toppr', industry: 'Education', size: '500-1000', location: 'Mumbai, Maharashtra', description: 'An online learning platform for students.' },

  // ==================== RETAIL ====================
  { name: 'Reliance Retail', industry: 'Retail', size: '10000+', location: 'Mumbai, Maharashtra', description: 'India\'s largest retail company.' },
  { name: 'DMart', industry: 'Retail', size: '10000+', location: 'Mumbai, Maharashtra', description: 'A leading Indian retail chain.' },
  { name: 'BigBasket', industry: 'Retail', size: '5000-10000', location: 'Bangalore, Karnataka', description: 'India\'s largest online grocery shopping platform.' },
  { name: 'Nykaa', industry: 'Retail', size: '1000-5000', location: 'Mumbai, Maharashtra', description: 'India\'s leading online beauty and lifestyle retailer.' },
  { name: 'Ajio', industry: 'Retail', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'An Indian online fashion and lifestyle store.' },
  { name: 'Myntra', industry: 'Retail', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'A leading online fashion and lifestyle retailer.' },
  { name: 'Shoppers Stop', industry: 'Retail', size: '1000-5000', location: 'Mumbai, Maharashtra', description: 'A leading Indian department store chain.' },
  { name: 'Lifestyle', industry: 'Retail', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'A leading fashion and lifestyle retailer.' },
  { name: 'Pantaloons', industry: 'Retail', size: '1000-5000', location: 'Gurgaon, Haryana', description: 'A leading Indian fashion retail chain.' },
  { name: 'Westside', industry: 'Retail', size: '500-1000', location: 'Mumbai, Maharashtra', description: 'A leading retail chain in India.' },

  // ==================== ENTERTAINMENT ====================
  { name: 'Netflix', industry: 'Entertainment', size: '1000-5000', location: 'Mumbai, Maharashtra', description: 'An American over-the-top content platform.' },
  { name: 'Spotify', industry: 'Entertainment', size: '1000-5000', location: 'Mumbai, Maharashtra', description: 'A global audio streaming and media services provider.' },
  { name: 'Disney+ Hotstar', industry: 'Entertainment', size: '1000-5000', location: 'Mumbai, Maharashtra', description: 'A leading streaming platform in India.' },
  { name: 'Zee5', industry: 'Entertainment', size: '1000-5000', location: 'Mumbai, Maharashtra', description: 'An Indian over-the-top streaming platform.' },
  { name: 'Viacom18', industry: 'Entertainment', size: '1000-5000', location: 'Mumbai, Maharashtra', description: 'A leading media and entertainment company.' },
  { name: 'Sony LIV', industry: 'Entertainment', size: '500-1000', location: 'Mumbai, Maharashtra', description: 'An online streaming platform.' },
  { name: 'ALTBalaji', industry: 'Entertainment', size: '100-500', location: 'Mumbai, Maharashtra', description: 'An Indian over-the-top media platform.' },
  { name: 'Eros International', industry: 'Entertainment', size: '100-500', location: 'Mumbai, Maharashtra', description: 'A leading Indian film production company.' },

  // ==================== TELECOMMUNICATION ====================
  { name: 'Jio', industry: 'Telecommunication', size: '10000+', location: 'Mumbai, Maharashtra', description: 'A leading telecom operator in India.' },
  { name: 'Airtel', industry: 'Telecommunication', size: '10000+', location: 'New Delhi', description: 'A leading global telecom services provider.' },
  { name: 'Vodafone Idea', industry: 'Telecommunication', size: '5000-10000', location: 'Mumbai, Maharashtra', description: 'A leading telecom operator in India.' },
  { name: 'BSNL', industry: 'Telecommunication', size: '10000+', location: 'New Delhi', description: 'Bharat Sanchar Nigam Limited, India\'s telecom provider.' },
  { name: 'Reliance Jio', industry: 'Telecommunication', size: '10000+', location: 'Mumbai, Maharashtra', description: 'A leading telecom operator in India.' },

  // ==================== FOOD & BEVERAGE ====================
  { name: 'Swiggy', industry: 'Food & Beverage', size: '5000-10000', location: 'Bangalore, Karnataka', description: 'A leading online food delivery platform in India.' },
  { name: 'Zomato', industry: 'Food & Beverage', size: '5000-10000', location: 'Gurgaon, Haryana', description: 'A leading online food delivery platform.' },
  { name: 'Dunzo', industry: 'Food & Beverage', size: '500-1000', location: 'Bangalore, Karnataka', description: 'An Indian on-demand delivery platform.' },
  { name: 'Domino\'s Pizza', industry: 'Food & Beverage', size: '1000-5000', location: 'Mumbai, Maharashtra', description: 'A leading pizza delivery chain.' },
  { name: 'McDonald\'s India', industry: 'Food & Beverage', size: '1000-5000', location: 'New Delhi', description: 'A leading fast food chain in India.' },
  { name: 'KFC India', industry: 'Food & Beverage', size: '1000-5000', location: 'Gurgaon, Haryana', description: 'A leading fast food chain.' },
  { name: 'Starbucks India', industry: 'Food & Beverage', size: '500-1000', location: 'Mumbai, Maharashtra', description: 'A leading coffee chain.' },
  { name: 'Café Coffee Day', industry: 'Food & Beverage', size: '500-1000', location: 'Bangalore, Karnataka', description: 'A leading coffee chain in India.' },

  // ==================== AUTOMOTIVE ====================
  { name: 'Ola', industry: 'Automotive', size: '1000-5000', location: 'Bangalore, Karnataka', description: 'India\'s largest mobility platform.' },
  { name: 'Ola Electric', industry: 'Automotive', size: '500-1000', location: 'Bangalore, Karnataka', description: 'A leading electric vehicle company.' },
  { name: 'Ather Energy', industry: 'Automotive', size: '100-500', location: 'Bangalore, Karnataka', description: 'A leading electric scooter manufacturer.' },
  { name: 'TVS Motor', industry: 'Automotive', size: '5000-10000', location: 'Chennai, Tamil Nadu', description: 'A leading two-wheeler manufacturer.' },
  { name: 'Royal Enfield', industry: 'Automotive', size: '1000-5000', location: 'Chennai, Tamil Nadu', description: 'A leading premium motorcycle manufacturer.' },
  { name: 'Piaggio', industry: 'Automotive', size: '500-1000', location: 'Pune, Maharashtra', description: 'A leading three-wheeler manufacturer.' }
];

// Job titles and skills
const jobData = [
  { title: 'Software Engineer', skills: ['Java', 'Python', 'JavaScript', 'SQL', 'Git'], experience: '0-3 years', salary: '5-15 LPA' },
  { title: 'Senior Software Engineer', skills: ['Java', 'Python', 'JavaScript', 'AWS', 'Docker'], experience: '3-6 years', salary: '15-30 LPA' },
  { title: 'Full Stack Developer', skills: ['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript'], experience: '2-4 years', salary: '10-20 LPA' },
  { title: 'Frontend Developer', skills: ['React', 'HTML', 'CSS', 'JavaScript', 'TypeScript'], experience: '1-3 years', salary: '6-12 LPA' },
  { title: 'Backend Developer', skills: ['Node.js', 'Python', 'Java', 'PostgreSQL', 'MongoDB'], experience: '2-5 years', salary: '10-18 LPA' },
  { title: 'DevOps Engineer', skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform'], experience: '3-5 years', salary: '15-25 LPA' },
  { title: 'Data Scientist', skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL', 'Statistics'], experience: '2-5 years', salary: '12-25 LPA' },
  { title: 'Data Analyst', skills: ['SQL', 'Python', 'Excel', 'Tableau', 'PowerBI'], experience: '1-3 years', salary: '5-10 LPA' },
  { title: 'Machine Learning Engineer', skills: ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 'AWS'], experience: '2-5 years', salary: '15-30 LPA' },
  { title: 'Product Manager', skills: ['Product Management', 'Agile', 'Scrum', 'Analytics', 'JIRA'], experience: '3-6 years', salary: '18-35 LPA' },
  { title: 'UX Designer', skills: ['Figma', 'Sketch', 'Adobe XD', 'User Research', 'Prototyping'], experience: '1-4 years', salary: '6-15 LPA' },
  { title: 'Cloud Architect', skills: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform'], experience: '5+ years', salary: '25-50 LPA' },
  { title: 'QA Engineer', skills: ['Selenium', 'JUnit', 'Test Automation', 'API Testing', 'CI/CD'], experience: '1-4 years', salary: '5-12 LPA' },
  { title: 'Mobile Developer', skills: ['Flutter', 'React Native', 'iOS', 'Android', 'Firebase'], experience: '1-3 years', salary: '8-18 LPA' },
  { title: 'Business Analyst', skills: ['SQL', 'Excel', 'Data Analysis', 'Requirements', 'Communication'], experience: '1-3 years', salary: '6-12 LPA' },
  { title: 'Technical Writer', skills: ['Documentation', 'API Docs', 'Markdown', 'Technical Writing'], experience: '1-3 years', salary: '4-8 LPA' },
  { title: 'Project Manager', skills: ['Project Management', 'PMP', 'Agile', 'Scrum', 'Risk Management'], experience: '3-7 years', salary: '15-30 LPA' },
  { title: 'HR Manager', skills: ['Recruitment', 'HR Policies', 'Employee Relations', 'Performance Management'], experience: '3-6 years', salary: '10-20 LPA' },
  { title: 'Sales Manager', skills: ['Sales', 'CRM', 'Business Development', 'Negotiation'], experience: '2-5 years', salary: '8-18 LPA' },
  { title: 'Marketing Manager', skills: ['Digital Marketing', 'SEO', 'Social Media', 'Analytics', 'Content'], experience: '2-5 years', salary: '8-16 LPA' }
];

const descriptions = [
  'We are looking for a talented and motivated professional to join our team.',
  'Join our dynamic team and help build the future of technology.',
  'We need an experienced professional to lead technical initiatives.',
  'This is an exciting opportunity to work on challenging problems.',
  'We are seeking a passionate individual who loves solving complex problems.',
  'Join us to work on world-class products used by millions of users.'
];

async function seedDatabase() {
  try {
    // Clear existing data
    await User.deleteMany({ role: { $in: ['recruiter', 'jobseeker'] } });
    await Job.deleteMany({});
    await Company.deleteMany({});
    console.log('Cleared existing data');

    // Create companies
    const createdCompanies = await Company.insertMany(companies);
    console.log(`Created ${createdCompanies.length} companies`);

    // Get unique industries
    const industries = [...new Set(companies.map(c => c.industry))];
    console.log('Industries:', industries);

    // Create recruiter users for each company
    const recruiters = [];
    for (let i = 0; i < createdCompanies.length; i++) {
      const company = createdCompanies[i];
      const recruiter = new User({
        name: `${company.name} HR`,
        email: `hr@${company.name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
        password: 'password123',
        role: 'recruiter',
        accountStatus: 'active',
        company: company._id,
        phone: `+91-555-${String(1000 + i).padStart(4, '0')}`,
        location: company.location,
        bio: `Recruiting for ${company.name}`
      });
      recruiters.push(recruiter);
    }
    const createdRecruiters = await User.insertMany(recruiters);
    console.log(`Created ${createdRecruiters.length} recruiters`);

    // Create jobs for each company
    const jobs = [];
    for (let i = 0; i < createdCompanies.length; i++) {
      const company = createdCompanies[i];
      const recruiter = createdRecruiters[i];
      
      // Create 2-4 jobs per company
      const numJobs = Math.floor(Math.random() * 3) + 2;
      
      for (let j = 0; j < numJobs; j++) {
        const jobTemplate = jobData[Math.floor(Math.random() * jobData.length)];
        const description = descriptions[Math.floor(Math.random() * descriptions.length)];
        
        const job = new Job({
          title: jobTemplate.title,
          description: `${description} As a ${jobTemplate.title} at ${company.name}, you will be responsible for developing innovative solutions.`,
          skillsRequired: jobTemplate.skills,
          experience: jobTemplate.experience,
          salary: jobTemplate.salary,
          company: company.name,
          location: company.location,
          postedBy: recruiter._id,
          approvalStatus: 'approved',
          isPremium: Math.random() > 0.5,
          applicants: []
        });
        jobs.push(job);
      }
    }
    
    const createdJobs = await Job.insertMany(jobs);
    console.log(`Created ${createdJobs.length} jobs`);

    // Create some job seekers
    const jobSeekerSkills = [
      ['JavaScript', 'React', 'Node.js', 'MongoDB'],
      ['Python', 'Machine Learning', 'TensorFlow', 'SQL'],
      ['Java', 'Spring Boot', 'PostgreSQL', 'AWS'],
      ['C++', 'Algorithms', 'Data Structures', 'Python'],
      ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
      ['React', 'TypeScript', 'Next.js', 'Tailwind'],
      ['Python', 'Django', 'PostgreSQL', 'REST APIs'],
      ['Flutter', 'Dart', 'Firebase', 'Mobile Development']
    ];

    const jobSeekers = [];
    const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Avery', 'Quinn', 'Cameron', 'Drew'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];

    for (let i = 0; i < 50; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const skills = jobSeekerSkills[Math.floor(Math.random() * jobSeekerSkills.length)];
      
      const jobSeeker = new User({
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@email.com`,
        password: 'password123',
        role: 'jobseeker',
        accountStatus: 'active',
        skills: skills,
        phone: `+91-555-${String(2000 + i).padStart(4, '0')}`,
        location: ['Bangalore', 'Hyderabad', 'Mumbai', 'Pune', 'Chennai', 'Gurgaon', 'Noida'][Math.floor(Math.random() * 7)],
        bio: 'Experienced professional looking for new opportunities',
        experience: ['0-1 years', '1-3 years', '3-5 years', '5+ years'][Math.floor(Math.random() * 4)],
        education: ['Bachelor\'s Degree', 'Master\'s Degree', 'PhD', 'Bootcamp'][Math.floor(Math.random() * 4)]
      });
      jobSeekers.push(jobSeeker);
    }

    const createdJobSeekers = await User.insertMany(jobSeekers);
    console.log(`Created ${createdJobSeekers.length} job seekers`);

    console.log('\n✅ Database seeded successfully!');
    console.log(`- ${createdCompanies.length} companies`);
    console.log(`- ${createdRecruiters.length} recruiters`);
    console.log(`- ${createdJobs.length} jobs`);
    console.log(`- ${createdJobSeekers.length} job seekers`);
    console.log(`- Industries: ${industries.join(', ')}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

