// Advanced seed data for companies, jobs, and users
// Run with: node seed-data.js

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

// Professional companies data - matching Company schema (no duplicates)
const companies = [
  { name: 'Google', description: 'A multinational technology company specializing in Internet-related services and products.', industry: 'Technology', size: '1000+', location: 'Mountain View, CA', website: 'https://google.com' },
  { name: 'Microsoft', description: 'A global leader in software, services, devices, and solutions.', industry: 'Technology', size: '1000+', location: 'Redmond, WA', website: 'https://microsoft.com' },
  { name: 'Amazon', description: 'An American multinational conglomerate focusing on e-commerce and cloud computing.', industry: 'E-commerce', size: '1000+', location: 'Seattle, WA', website: 'https://amazon.com' },
  { name: 'Apple', description: 'A leading technology company that designs, develops, and sells consumer electronics.', industry: 'Technology', size: '1000+', location: 'Cupertino, CA', website: 'https://apple.com' },
  { name: 'Meta', description: 'A social media and technology company building products that help people connect.', industry: 'Technology', size: '1000+', location: 'Menlo Park, CA', website: 'https://meta.com' },
  { name: 'Netflix', description: 'A streaming service offering a wide variety of TV shows, movies, and original content.', industry: 'Entertainment', size: '501-1000', location: 'Los Gatos, CA', website: 'https://netflix.com' },
  { name: 'Adobe', description: 'A software company providing creative, marketing, and document management solutions.', industry: 'Technology', size: '1000+', location: 'San Jose, CA', website: 'https://adobe.com' },
  { name: 'Salesforce', description: 'A global leader in cloud-based CRM and enterprise software.', industry: 'Technology', size: '1000+', location: 'San Francisco, CA', website: 'https://salesforce.com' },
  { name: 'Oracle', description: 'A leading database software and technology company.', industry: 'Technology', size: '1000+', location: 'Austin, TX', website: 'https://oracle.com' },
  { name: 'IBM', description: 'A global technology and consulting company.', industry: 'Technology', size: '1000+', location: 'Armonk, NY', website: 'https://ibm.com' },
  { name: 'Intel', description: 'A leading semiconductor company manufacturing microprocessors and other integrated circuits.', industry: 'Technology', size: '1000+', location: 'Santa Clara, CA', website: 'https://intel.com' },
  { name: 'Cisco Systems', description: 'A worldwide leader in networking and IT infrastructure.', industry: 'Technology', size: '1000+', location: 'San Jose, CA', website: 'https://cisco.com' },
  { name: 'NVIDIA', description: 'A technology company known for GPUs and AI computing.', industry: 'Technology', size: '1000+', location: 'Santa Clara, CA', website: 'https://nvidia.com' },
  { name: 'Tesla', description: 'An electric vehicle and clean energy company.', industry: 'Automotive', size: '1000+', location: 'Palo Alto, CA', website: 'https://tesla.com' },
  { name: 'PayPal', description: 'A global payments company operating an online payments system.', industry: 'Fintech', size: '1000+', location: 'San Jose, CA', website: 'https://paypal.com' },
  { name: 'Visa', description: 'A global payments technology company facilitating electronic funds transfers.', industry: 'Fintech', size: '1000+', location: 'San Francisco, CA', website: 'https://visa.com' },
  { name: 'Goldman Sachs', description: 'A leading global investment banking and securities firm.', industry: 'Finance', size: '1000+', location: 'New York, NY', website: 'https://goldmansachs.com' },
  { name: 'JPMorgan Chase', description: 'A leading global financial services firm.', industry: 'Finance', size: '1000+', location: 'New York, NY', website: 'https://jpmorganchase.com' },
  { name: 'Morgan Stanley', description: 'A leading global financial services firm.', industry: 'Finance', size: '1000+', location: 'New York, NY', website: 'https://morganstanley.com' },
  { name: 'Bank of America', description: 'A multinational investment bank and financial services company.', industry: 'Finance', size: '1000+', location: 'Charlotte, NC', website: 'https://bankofamerica.com' },
  { name: 'Walmart', description: 'The largest discount department store chain in the world.', industry: 'Retail', size: '1000+', location: 'Bentonville, AR', website: 'https://walmart.com' },
  { name: 'Target', description: 'A large discount department store retailer.', industry: 'Retail', size: '1000+', location: 'Minneapolis, MN', website: 'https://target.com' },
  { name: 'Costco', description: 'A membership warehouse club offering quality products at low prices.', industry: 'Retail', size: '1000+', location: 'Issaquah, WA', website: 'https://costco.com' },
  { name: 'Starbucks', description: 'The largest coffeehouse chain in the world.', industry: 'Food & Beverage', size: '1000+', location: 'Seattle, WA', website: 'https://starbucks.com' },
  { name: 'McDonalds', description: 'A global fast food chain.', industry: 'Food & Beverage', size: '1000+', location: 'Chicago, IL', website: 'https://mcdonalds.com' },
  { name: 'Nike', description: 'A leading athletic footwear and apparel company.', industry: 'Retail', size: '1000+', location: 'Beaverton, OR', website: 'https://nike.com' },
  { name: 'Adidas', description: 'A global athletic footwear and apparel company.', industry: 'Retail', size: '1000+', location: 'Portland, OR', website: 'https://adidas.com' },
  { name: 'Ford Motor Company', description: 'An American multinational automobile manufacturer.', industry: 'Automotive', size: '1000+', location: 'Dearborn, MI', website: 'https://ford.com' },
  { name: 'General Motors', description: 'A global automotive company.', industry: 'Automotive', size: '1000+', location: 'Detroit, MI', website: 'https://gm.com' },
  { name: 'Boeing', description: 'The largest aerospace company in the world.', industry: 'Aerospace', size: '1000+', location: 'Chicago, IL', website: 'https://boeing.com' },
  { name: 'Lockheed Martin', description: 'A global security and aerospace company.', industry: 'Aerospace', size: '1000+', location: 'Bethesda, MD', website: 'https://lockheedmartin.com' },
  { name: 'SpaceX', description: 'An American aerospace manufacturer and space transportation company.', industry: 'Aerospace', size: '501-1000', location: 'Hawthorne, CA', website: 'https://spacex.com' },
  { name: 'Uber', description: 'A technology company developing and operating ride-sharing apps.', industry: 'Technology', size: '1000+', location: 'San Francisco, CA', website: 'https://uber.com' },
  { name: 'Lyft', description: 'An American ridesharing company.', industry: 'Technology', size: '501-1000', location: 'San Francisco, CA', website: 'https://lyft.com' },
  { name: 'Airbnb', description: 'An online marketplace for lodging and travel experiences.', industry: 'Technology', size: '501-1000', location: 'San Francisco, CA', website: 'https://airbnb.com' },
  { name: 'Stripe', description: 'A financial services and software company for internet payments.', industry: 'Fintech', size: '501-1000', location: 'San Francisco, CA', website: 'https://stripe.com' },
  { name: 'Square', description: 'A financial services and mobile payment company.', industry: 'Fintech', size: '501-1000', location: 'San Francisco, CA', website: 'https://squareup.com' },
  { name: 'Twitter', description: 'A social media and microblogging service.', industry: 'Technology', size: '501-1000', location: 'San Francisco, CA', website: 'https://twitter.com' },
  { name: 'Snap Inc', description: 'A camera and social media company.', industry: 'Technology', size: '501-1000', location: 'Santa Monica, CA', website: 'https://snap.com' },
  { name: 'Pinterest', description: 'A visual discovery engine for images and ideas.', industry: 'Technology', size: '501-1000', location: 'San Francisco, CA', website: 'https://pinterest.com' },
  { name: 'LinkedIn', description: 'A professional networking platform.', industry: 'Technology', size: '1000+', location: 'Sunnyvale, CA', website: 'https://linkedin.com' },
  { name: 'Dropbox', description: 'A file hosting service offering cloud storage and collaboration.', industry: 'Technology', size: '501-1000', location: 'San Francisco, CA', website: 'https://dropbox.com' },
  { name: 'Zoom', description: 'A video communications company offering cloud-based video conferencing.', industry: 'Technology', size: '501-1000', location: 'San Jose, CA', website: 'https://zoom.us' },
  { name: 'Atlassian', description: 'A software company developing products for software developers and project managers.', industry: 'Technology', size: '501-1000', location: 'San Francisco, CA', website: 'https://atlassian.com' },
  { name: 'Shopify', description: 'A leading commerce platform for selling online and in-store.', industry: 'E-commerce', size: '501-1000', location: 'Ottawa, Canada', website: 'https://shopify.com' },
  { name: 'Spotify', description: 'A Swedish audio streaming and media services provider.', industry: 'Entertainment', size: '501-1000', location: 'Stockholm, Sweden', website: 'https://spotify.com' },
  { name: 'Discord', description: 'A voice and text communication app for gamers.', industry: 'Technology', size: '201-500', location: 'San Francisco, CA', website: 'https://discord.com' },
  { name: 'Figma', description: 'A collaborative interface design tool.', industry: 'Technology', size: '201-500', location: 'San Francisco, CA', website: 'https://figma.com' },
  { name: 'Notion', description: 'A productivity and note-taking tool.', industry: 'Technology', size: '201-500', location: 'San Francisco, CA', website: 'https://notion.so' },
  { name: 'Robinhood', description: 'A financial services company offering commission-free trading.', industry: 'Fintech', size: '201-500', location: 'Menlo Park, CA', website: 'https://robinhood.com' },
  { name: 'Coinbase', description: 'A digital currency exchange and wallet service.', industry: 'Fintech', size: '201-500', location: 'San Francisco, CA', website: 'https://coinbase.com' },
  { name: 'DoorDash', description: 'An online food ordering and delivery platform.', industry: 'Food & Beverage', size: '501-1000', location: 'San Francisco, CA', website: 'https://doordash.com' },
  { name: 'Instacart', description: 'A grocery delivery and pick-up service.', industry: 'E-commerce', size: '501-1000', location: 'San Francisco, CA', website: 'https://instacart.com' },
  { name: 'Groupon', description: 'A global e-commerce marketplace connecting consumers with local businesses.', industry: 'E-commerce', size: '501-1000', location: 'Chicago, IL', website: 'https://groupon.com' },
  { name: 'Zillow', description: 'An online real estate marketplace.', industry: 'Real Estate', size: '501-1000', location: 'Seattle, WA', website: 'https://zillow.com' },
  { name: 'Redfin', description: 'A real estate brokerage offering home buying and selling services.', industry: 'Real Estate', size: '501-1000', location: 'Seattle, WA', website: 'https://redfin.com' },
  { name: 'Palantir', description: 'A big data analytics company serving government and enterprise clients.', industry: 'Technology', size: '501-1000', location: 'Denver, CO', website: 'https://palantir.com' },
  { name: 'Snowflake', description: 'A cloud computing-based data warehousing company.', industry: 'Technology', size: '501-1000', location: 'San Mateo, CA', website: 'https://snowflake.com' },
  { name: 'Databricks', description: 'A unified analytics platform built on Apache Spark.', industry: 'Technology', size: '501-1000', location: 'San Francisco, CA', website: 'https://databricks.com' },
  { name: 'Twilio', description: 'A cloud communications platform for building voice, video, and messaging apps.', industry: 'Technology', size: '501-1000', location: 'San Francisco, CA', website: 'https://twilio.com' },
  { name: 'Okta', description: 'An enterprise identity and access management company.', industry: 'Technology', size: '501-1000', location: 'San Francisco, CA', website: 'https://okta.com' },
  { name: 'DocuSign', description: 'An electronic signature technology company.', industry: 'Technology', size: '501-1000', location: 'San Francisco, CA', website: 'https://docusign.com' },
  { name: 'ServiceNow', description: 'A cloud computing platform to automate enterprise operations.', industry: 'Technology', size: '1000+', location: 'Santa Clara, CA', website: 'https://servicenow.com' },
  { name: 'Workday', description: 'A cloud-based financial and human capital management software.', industry: 'Technology', size: '1000+', location: 'Pleasanton, CA', website: 'https://workday.com' },
  { name: 'Splunk', description: 'A software platform for searching, monitoring, and analyzing machine data.', industry: 'Technology', size: '501-1000', location: 'San Francisco, CA', website: 'https://splunk.com' },
  { name: 'MongoDB', description: 'A NoSQL database program using JSON-like documents.', industry: 'Technology', size: '501-1000', location: 'New York, NY', website: 'https://mongodb.com' },
  { name: 'Elastic', description: 'A search and analytics engine company.', industry: 'Technology', size: '501-1000', location: 'Mountain View, CA', website: 'https://elastic.co' },
  { name: 'Cloudflare', description: 'A web infrastructure and security company.', industry: 'Technology', size: '501-1000', location: 'San Francisco, CA', website: 'https://cloudflare.com' },
  { name: 'GitHub', description: 'A platform for version control and collaboration.', industry: 'Technology', size: '501-1000', location: 'San Francisco, CA', website: 'https://github.com' },
  { name: 'GitLab', description: 'A DevOps platform providing Git repository management and CI/CD.', industry: 'Technology', size: '201-500', location: 'San Francisco, CA', website: 'https://gitlab.com' },
  { name: 'Trello', description: 'A web-based list-making application.', industry: 'Technology', size: '201-500', location: 'New York, NY', website: 'https://trello.com' },
  { name: 'InVision', description: 'A design and collaboration platform.', industry: 'Technology', size: '201-500', location: 'New York, NY', website: 'https://invisionapp.com' },
  { name: 'BuzzFeed', description: 'A digital media and entertainment company.', industry: 'Media', size: '501-1000', location: 'New York, NY', website: 'https://buzzfeed.com' },
  { name: 'Hulu', description: 'A streaming service for TV shows and movies.', industry: 'Entertainment', size: '501-1000', location: 'Santa Monica, CA', website: 'https://hulu.com' },
  { name: 'Disney', description: 'A multinational entertainment and media company.', industry: 'Entertainment', size: '1000+', location: 'Burbank, CA', website: 'https://disney.com' },
  { name: 'Warner Bros', description: 'A film and entertainment company.', industry: 'Entertainment', size: '1000+', location: 'Burbank, CA', website: 'https://warnerbros.com' },
  { name: 'Comcast', description: 'A global media and technology company.', industry: 'Telecommunications', size: '1000+', location: 'Philadelphia, PA', website: 'https://comcast.com' },
  { name: 'ATT', description: 'An American multinational telecommunications holding company.', industry: 'Telecommunications', size: '1000+', location: 'Dallas, TX', website: 'https://att.com' },
  { name: 'Verizon', description: 'A global communications and technology company.', industry: 'Telecommunications', size: '1000+', location: 'New York, NY', website: 'https://verizon.com' },
  { name: 'TMobile', description: 'A wireless network operator.', industry: 'Telecommunications', size: '1000+', location: 'Bellevue, WA', website: 'https://t-mobile.com' },
  { name: 'Samsung', description: 'A South Korean multinational conglomerate.', industry: 'Electronics', size: '1000+', location: 'Suwon, South Korea', website: 'https://samsung.com' },
  { name: 'Sony', description: 'A Japanese multinational conglomerate.', industry: 'Electronics', size: '1000+', location: 'Tokyo, Japan', website: 'https://sony.com' },
  { name: 'LG', description: 'A South Korean electronics company.', industry: 'Electronics', size: '1000+', location: 'Seoul, South Korea', website: 'https://lg.com' },
  { name: 'Dell', description: 'A computer technology company.', industry: 'Technology', size: '1000+', location: 'Round Rock, TX', website: 'https://dell.com' },
  { name: 'HP', description: 'A global provider of personal computers and printing solutions.', industry: 'Technology', size: '1000+', location: 'Palo Alto, CA', website: 'https://hp.com' },
  { name: 'Lenovo', description: 'A Chinese multinational technology company.', industry: 'Technology', size: '1000+', location: 'Beijing, China', website: 'https://lenovo.com' },
  { name: 'Accenture', description: 'A global professional services company.', industry: 'Consulting', size: '1000+', location: 'Dublin, Ireland', website: 'https://accenture.com' },
  { name: 'Deloitte', description: 'A global professional services firm.', industry: 'Consulting', size: '1000+', location: 'New York, NY', website: 'https://deloitte.com' },
  { name: 'PwC', description: 'A multinational professional services network.', industry: 'Consulting', size: '1000+', location: 'London, UK', website: 'https://pwc.com' },
  { name: 'EY', description: 'A multinational professional services firm.', industry: 'Consulting', size: '1000+', location: 'London, UK', website: 'https://ey.com' },
  { name: 'KPMG', description: 'A multinational professional services company.', industry: 'Consulting', size: '1000+', location: 'Amsterdam, Netherlands', website: 'https://kpmg.com' },
];

// Valid experience values: '0-1 years', '1-3 years', '3-5 years', '5+ years'
const validExperiences = ['0-1 years', '1-3 years', '3-5 years', '5+ years'];

// Job titles and their required skills - using only valid experience values
const jobData = [
  { title: 'Senior Software Engineer', skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes', 'GraphQL'], experience: '3-5 years', salary: '$120,000 - $180,000' },
  { title: 'Frontend Developer', skills: ['JavaScript', 'React', 'TypeScript', 'HTML', 'CSS', 'Redux', 'Next.js', 'Tailwind'], experience: '1-3 years', salary: '$80,000 - $120,000' },
  { title: 'Backend Developer', skills: ['Node.js', 'Python', 'Java', 'PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'Docker'], experience: '1-3 years', salary: '$100,000 - $150,000' },
  { title: 'Full Stack Developer', skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Express', 'AWS', 'Docker', 'Git'], experience: '1-3 years', salary: '$90,000 - $140,000' },
  { title: 'DevOps Engineer', skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Ansible', 'Linux', 'Python'], experience: '3-5 years', salary: '$130,000 - $170,000' },
  { title: 'Data Scientist', skills: ['Python', 'Machine Learning', 'TensorFlow', 'Pandas', 'SQL', 'Statistics', 'NLP', 'Deep Learning'], experience: '3-5 years', salary: '$110,000 - $160,000' },
  { title: 'Machine Learning Engineer', skills: ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 'AWS', 'Computer Vision', 'NLP', 'MLOps'], experience: '5+ years', salary: '$130,000 - $190,000' },
  { title: 'Data Analyst', skills: ['SQL', 'Python', 'Tableau', 'Excel', 'PowerBI', 'Statistics', 'R', 'Data Visualization'], experience: '0-1 years', salary: '$70,000 - $100,000' },
  { title: 'Product Manager', skills: ['Product Management', 'Agile', 'Scrum', 'User Research', 'Roadmapping', 'Analytics', 'JIRA'], experience: '3-5 years', salary: '$110,000 - $160,000' },
  { title: 'UX Designer', skills: ['Figma', 'Sketch', 'Adobe XD', 'User Research', 'Prototyping', 'Wireframing', 'Design Systems'], experience: '1-3 years', salary: '$80,000 - $120,000' },
  { title: 'Cloud Architect', skills: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform', 'Cloud Security', 'Architecture', 'Python'], experience: '5+ years', salary: '$150,000 - $220,000' },
  { title: 'Security Engineer', skills: ['Cybersecurity', 'Penetration Testing', 'SIEM', 'Firewalls', 'Encryption', 'Python', 'Linux', 'Networking'], experience: '3-5 years', salary: '$120,000 - $170,000' },
  { title: 'QA Engineer', skills: ['Selenium', 'JUnit', 'Test Automation', 'API Testing', 'JavaScript', 'Python', 'CI/CD', 'Agile'], experience: '1-3 years', salary: '$70,000 - $110,000' },
  { title: 'Mobile Developer iOS', skills: ['Swift', 'iOS', 'Objective-C', 'Xcode', 'Core Data', 'REST APIs', 'Firebase', 'UIKit'], experience: '1-3 years', salary: '$90,000 - $140,000' },
  { title: 'Mobile Developer Android', skills: ['Kotlin', 'Java', 'Android', 'Jetpack', 'Firebase', 'REST APIs', 'MVVM', 'Gradle'], experience: '1-3 years', salary: '$90,000 - $140,000' },
  { title: 'Blockchain Developer', skills: ['Solidity', 'Ethereum', 'Web3', 'JavaScript', 'Smart Contracts', 'DeFi', 'NFT', 'Node.js'], experience: '3-5 years', salary: '$100,000 - $180,000' },
  { title: 'Technical Lead', skills: ['JavaScript', 'System Design', 'AWS', 'Leadership', 'Agile', 'Architecture', 'Mentoring', 'CI/CD'], experience: '5+ years', salary: '$150,000 - $200,000' },
  { title: 'Site Reliability Engineer', skills: ['Linux', 'Python', 'AWS', 'Kubernetes', 'Monitoring', 'Incident Response', 'Automation', 'Docker'], experience: '3-5 years', salary: '$130,000 - $180,000' },
  { title: 'Database Administrator', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Database Design', 'Performance Tuning', 'Backup', 'Security'], experience: '3-5 years', salary: '$100,000 - $150,000' },
  { title: 'Solutions Architect', skills: ['AWS', 'Solution Architecture', 'System Design', 'Cloud Security', 'Kubernetes', 'Enterprise Software'], experience: '5+ years', salary: '$140,000 - $200,000' },
  { title: 'Python Developer', skills: ['Python', 'Django', 'Flask', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS', 'REST APIs'], experience: '1-3 years', salary: '$90,000 - $140,000' },
  { title: 'Java Developer', skills: ['Java', 'Spring Boot', 'Microservices', 'Maven', 'JUnit', 'AWS', 'PostgreSQL', 'Kafka'], experience: '3-5 years', salary: '$100,000 - $150,000' },
  { title: 'C++ Developer', skills: ['C++', 'STL', 'Algorithms', 'Data Structures', 'Multithreading', 'Performance Optimization', 'Linux'], experience: '3-5 years', salary: '$110,000 - $160,000' },
  { title: 'Go Developer', skills: ['Go', 'Microservices', 'Docker', 'Kubernetes', 'REST APIs', 'gRPC', 'PostgreSQL', 'Redis'], experience: '1-3 years', salary: '$100,000 - $150,000' },
  { title: 'Data Engineer', skills: ['Python', 'SQL', 'Apache Spark', 'ETL', 'Airflow', 'AWS', 'Data Pipeline', 'Big Data'], experience: '3-5 years', salary: '$120,000 - $170,000' },
  { title: 'AI Research Scientist', skills: ['Machine Learning', 'Deep Learning', 'Python', 'TensorFlow', 'PyTorch', 'Research', 'NLP'], experience: '5+ years', salary: '$140,000 - $220,000' },
];

// Sample job descriptions
const descriptions = [
  'We are looking for a talented and motivated professional to join our team.',
  'Join our dynamic team and help build the future of technology.',
  'We need an experienced professional to lead technical initiatives.',
  'This is an exciting opportunity to work on challenging problems.',
  'We are seeking a passionate individual who loves solving complex problems.',
  'Join us to work on world-class products used by millions of users.',
];

async function seedDatabase() {
  try {
    // First, create an admin user if not exists
    let admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      admin = new User({
        name: 'Admin',
        email: 'admin@jobportal.com',
        password: 'admin123',
        role: 'admin',
        accountStatus: 'active'
      });
      await admin.save();
      console.log('Created admin user');
    }

    // Clear existing data (except admin)
    await User.deleteMany({ role: { $in: ['recruiter', 'jobseeker'] } });
    await Job.deleteMany({});
    await Company.deleteMany({});
    console.log('Cleared existing data');

    // Create companies with admin as createdBy
    const companiesWithCreator = companies.map(c => ({
      ...c,
      createdBy: admin._id
    }));
    const createdCompanies = await Company.insertMany(companiesWithCreator);
    console.log(`Created ${createdCompanies.length} companies`);

    // Create recruiter users for each company
    const recruiters = [];
    for (let i = 0; i < createdCompanies.length; i++) {
      const company = createdCompanies[i];
      const companyName = company.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      const recruiter = new User({
        name: `${company.name} HR`,
        email: `hr@${companyName}.com`,
        password: 'password123',
        role: 'recruiter',
        accountStatus: 'active',
        company: company._id,
        phone: `+1-555-${String(1000 + i).padStart(4, '0')}`,
        location: company.location,
        bio: `Recruiting for ${company.name}`
      });
      recruiters.push(recruiter);
    }
    const createdRecruiters = await User.insertMany(recruiters);
    console.log(`Created ${createdRecruiters.length} recruiters`);

    // Update companies with recruiter as createdBy
    for (let i = 0; i < createdCompanies.length; i++) {
      createdCompanies[i].createdBy = createdRecruiters[i]._id;
      await createdCompanies[i].save();
    }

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
        
        // Use valid experience value
        const experience = validExperiences[Math.floor(Math.random() * validExperiences.length)];
        
        const job = new Job({
          title: jobTemplate.title,
          description: `${description} As a ${jobTemplate.title} at ${company.name}.`,
          skillsRequired: jobTemplate.skills,
          experience: experience,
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

    // Create 100 job seekers
    const jobSeekerSkillsList = [
      ['JavaScript', 'React', 'Node.js', 'MongoDB'],
      ['Python', 'Machine Learning', 'TensorFlow', 'SQL'],
      ['Java', 'Spring Boot', 'PostgreSQL', 'AWS'],
      ['C++', 'Algorithms', 'Data Structures', 'Python'],
      ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
      ['React', 'TypeScript', 'Next.js', 'Tailwind'],
      ['Python', 'Django', 'PostgreSQL', 'REST APIs'],
      ['Flutter', 'Dart', 'Firebase', 'Mobile Development'],
      ['Swift', 'iOS', 'Objective-C', 'Xcode'],
      ['Kotlin', 'Android', 'Jetpack', 'Firebase'],
      ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
      ['SQL', 'MySQL', 'Database Design', 'ETL'],
      ['Git', 'CI/CD', 'Jenkins', 'DevOps'],
      ['Machine Learning', 'Python', 'Data Analysis', 'Pandas'],
      ['UI/UX Design', 'Figma', 'Adobe XD', 'Prototyping'],
    ];

    const jobSeekers = [];
    const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Avery', 'Quinn', 'Cameron', 'Drew', 'Jamie', 'Reese', 'Parker', 'Sage', 'Blake', 'Dakota', 'Finley', 'Hayden', 'Logan', 'Peyton', 'Charlie', 'Sam', 'River', 'Emery', 'Phoenix', 'Aria', 'Skyler', 'Rowan', 'Kai', 'Eden'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson'];

    for (let i = 0; i < 100; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const skills = jobSeekerSkillsList[Math.floor(Math.random() * jobSeekerSkillsList.length)];
      
      const jobSeeker = new User({
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@email.com`,
        password: 'password123',
        role: 'jobseeker',
        accountStatus: 'active',
        skills: skills,
        phone: `+1-555-${String(2000 + i).padStart(4, '0')}`,
        location: ['New York, NY', 'San Francisco, CA', 'Seattle, WA', 'Austin, TX', 'Boston, MA', 'Chicago, IL', 'Los Angeles, CA', 'Denver, CO', 'Portland, OR', 'Miami, FL', 'Atlanta, GA', 'Dallas, TX'][Math.floor(Math.random() * 12)],
        bio: 'Experienced professional looking for new opportunities',
        experience: validExperiences[Math.floor(Math.random() * validExperiences.length)],
        education: ['Bachelor\'s Degree', 'Master\'s Degree', 'PhD', 'Bootcamp', 'High School'][Math.floor(Math.random() * 5)]
      });
      jobSeekers.push(jobSeeker);
    }

    const createdJobSeekers = await User.insertMany(jobSeekers);
    console.log(`Created ${createdJobSeekers.length} job seekers`);

    // Create applications - simplified approach
    const jobsList = await Job.find().limit(80);
    
    for (let i = 0; i < createdJobSeekers.length; i++) {
      const jobSeeker = createdJobSeekers[i];
      const numApplications = Math.floor(Math.random() * 6) + 1;
      
      for (let j = 0; j < numApplications; j++) {
        const jobIndex = Math.floor(Math.random() * jobsList.length);
        const targetJob = jobsList[jobIndex];
        
        const statuses = ['pending', 'reviewed', 'shortlisted', 'rejected'];
        
        targetJob.applicants.push({
          user: jobSeeker._id,
          appliedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
          status: statuses[Math.floor(Math.random() * statuses.length)]
        });
        await targetJob.save();
      }
    }

    console.log('Created applications');
    console.log('\n✅ Database seeded successfully!');
    console.log(`- ${createdCompanies.length} companies`);
    console.log(`- ${createdRecruiters.length} recruiters`);
    console.log(`- ${createdJobs.length} jobs`);
    console.log(`- ${createdJobSeekers.length} job seekers`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
