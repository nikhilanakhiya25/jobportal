// Advanced seed data for companies, jobs, and users
// Run with: node seed-companies.js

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

// Professional companies data
const companies = [
  { name: 'Google', industry: 'Technology', size: '10000+', location: 'Mountain View, CA' },
  { name: 'Microsoft', industry: 'Technology', size: '10000+', location: 'Redmond, WA' },
  { name: 'Amazon', industry: 'E-commerce', size: '10000+', location: 'Seattle, WA' },
  { name: 'Apple', industry: 'Technology', size: '10000+', location: 'Cupertino, CA' },
  { name: 'Meta', industry: 'Technology', size: '10000+', location: 'Menlo Park, CA' },
  { name: 'Netflix', industry: 'Entertainment', size: '1000-5000', location: 'Los Gatos, CA' },
  { name: 'Adobe', industry: 'Technology', size: '5000-10000', location: 'San Jose, CA' },
  { name: 'Salesforce', industry: 'Technology', size: '5000-10000', location: 'San Francisco, CA' },
  { name: 'Oracle', industry: 'Technology', size: '10000+', location: 'Austin, TX' },
  { name: 'IBM', industry: 'Technology', size: '10000+', location: 'Armonk, NY' },
  { name: 'Intel', industry: 'Technology', size: '10000+', location: 'Santa Clara, CA' },
  { name: 'Cisco Systems', industry: 'Technology', size: '10000+', location: 'San Jose, CA' },
  { name: 'NVIDIA', industry: 'Technology', size: '5000-10000', location: 'Santa Clara, CA' },
  { name: 'Tesla', industry: 'Automotive', size: '5000-10000', location: 'Palo Alto, CA' },
  { name: 'PayPal', industry: 'Fintech', size: '5000-10000', location: 'San Jose, CA' },
  { name: 'Visa', industry: 'Fintech', size: '5000-10000', location: 'San Francisco, CA' },
  { name: 'Goldman Sachs', industry: 'Finance', size: '5000-10000', location: 'New York, NY' },
  { name: 'JPMorgan Chase', industry: 'Finance', size: '10000+', location: 'New York, NY' },
  { name: 'Morgan Stanley', industry: 'Finance', size: '5000-10000', location: 'New York, NY' },
  { name: 'Bank of America', industry: 'Finance', size: '10000+', location: 'Charlotte, NC' },
  { name: 'Walmart', industry: 'Retail', size: '10000+', location: 'Bentonville, AR' },
  { name: 'Target', industry: 'Retail', size: '10000+', location: 'Minneapolis, MN' },
  { name: 'Costco', industry: 'Retail', size: '10000+', location: ' Issaquah, WA' },
  { name: 'Starbucks', industry: 'Food & Beverage', size: '10000+', location: 'Seattle, WA' },
  { name: 'McDonald\'s', industry: 'Food & Beverage', size: '10000+', location: 'Chicago, IL' },
  { name: 'Nike', industry: 'Retail', size: '5000-10000', location: 'Beaverton, OR' },
  { name: 'Adidas', industry: 'Retail', size: '5000-10000', location: 'Portland, OR' },
  { name: 'Ford Motor Company', industry: 'Automotive', size: '10000+', location: 'Dearborn, MI' },
  { name: 'General Motors', industry: 'Automotive', size: '10000+', location: 'Detroit, MI' },
  { name: 'Boeing', industry: 'Aerospace', size: '10000+', location: 'Chicago, IL' },
  { name: 'Lockheed Martin', industry: 'Aerospace', size: '10000+', location: 'Bethesda, MD' },
  { name: 'SpaceX', industry: 'Aerospace', size: '1000-5000', location: 'Hawthorne, CA' },
  { name: 'Uber', industry: 'Technology', size: '5000-10000', location: 'San Francisco, CA' },
  { name: 'Lyft', industry: 'Technology', size: '1000-5000', location: 'San Francisco, CA' },
  { name: 'Airbnb', industry: 'Technology', size: '1000-5000', location: 'San Francisco, CA' },
  { name: 'Stripe', industry: 'Fintech', size: '1000-5000', location: 'San Francisco, CA' },
  { name: 'Square', industry: 'Fintech', size: '1000-5000', location: 'San Francisco, CA' },
  { name: 'Twitter', industry: 'Technology', size: '1000-5000', location: 'San Francisco, CA' },
  { name: 'Snap Inc', industry: 'Technology', size: '1000-5000', location: 'Santa Monica, CA' },
  { name: 'Pinterest', industry: 'Technology', size: '1000-5000', location: 'San Francisco, CA' },
  { name: 'LinkedIn', industry: 'Technology', size: '5000-10000', location: 'Sunnyvale, CA' },
  { name: 'Dropbox', industry: 'Technology', size: '1000-5000', location: 'San Francisco, CA' },
  { name: 'Slack', industry: 'Technology', size: '1000-5000', location: 'San Francisco, CA' },
  { name: 'Zoom', industry: 'Technology', size: '1000-5000', location: 'San Jose, CA' },
  { name: 'Atlassian', industry: 'Technology', size: '1000-5000', location: 'San Francisco, CA' },
  { name: 'Shopify', industry: 'E-commerce', size: '1000-5000', location: 'Ottawa, Canada' },
  { name: 'Spotify', industry: 'Entertainment', size: '1000-5000', location: 'Stockholm, Sweden' },
  { name: 'Discord', industry: 'Technology', size: '100-500', location: 'San Francisco, CA' },
  { name: 'Figma', industry: 'Technology', size: '100-500', location: 'San Francisco, CA' },
  { name: 'Notion', industry: 'Technology', size: '100-500', location: 'San Francisco, CA' },
  { name: 'Robinhood', industry: 'Fintech', size: '500-1000', location: 'Menlo Park, CA' },
  { name: 'Coinbase', industry: 'Fintech', size: '500-1000', location: 'San Francisco, CA' },
  { name: 'DoorDash', industry: 'Food & Beverage', size: '1000-5000', location: 'San Francisco, CA' },
  { name: 'Instacart', industry: 'E-commerce', size: '1000-5000', location: 'San Francisco, CA' },
  { name: 'Postmates', industry: 'Food & Beverage', size: '500-1000', location: 'San Francisco, CA' },
  { name: 'Groupon', industry: 'E-commerce', size: '1000-5000', location: 'Chicago, IL' },
  { name: 'Zillow', industry: 'Real Estate', size: '1000-5000', location: 'Seattle, WA' },
  { name: 'Redfin', industry: 'Real Estate', size: '1000-5000', location: 'Seattle, WA' },
  { name: 'Slack Technologies', industry: 'Technology', size: '1000-5000', location: 'San Francisco, CA' },
  { name: 'Palantir', industry: 'Technology', size: '1000-5000', location: 'Denver, CO' },
  { name: 'Snowflake', industry: 'Technology', size: '1000-5000', location: 'San Mateo, CA' },
  { name: 'Databricks', industry: 'Technology', size: '1000-5000', location: 'San Francisco, CA' },
];

// Job titles and their required skills
const jobData = [
  {
    title: 'Senior Software Engineer',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes', 'GraphQL'],
    experience: '3-5 years',
    salary: '$120,000 - $180,000'
  },
  {
    title: 'Frontend Developer',
    skills: ['JavaScript', 'React', 'TypeScript', 'HTML', 'CSS', 'Redux', 'Next.js', 'Tailwind'],
    experience: '1-3 years',
    salary: '$80,000 - $120,000'
  },
  {
    title: 'Backend Developer',
    skills: ['Node.js', 'Python', 'Java', 'PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'Docker'],
    experience: '2-4 years',
    salary: '$100,000 - $150,000'
  },
  {
    title: 'Full Stack Developer',
    skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Express', 'AWS', 'Docker', 'Git'],
    experience: '2-5 years',
    salary: '$90,000 - $140,000'
  },
  {
    title: 'DevOps Engineer',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Ansible', 'Linux', 'Python'],
    experience: '3-5 years',
    salary: '$130,000 - $170,000'
  },
  {
    title: 'Data Scientist',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'Pandas', 'SQL', 'Statistics', 'NLP', 'Deep Learning'],
    experience: '2-5 years',
    salary: '$110,000 - $160,000'
  },
  {
    title: 'Machine Learning Engineer',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 'AWS', 'Computer Vision', 'NLP', 'MLOps'],
    experience: '3-6 years',
    salary: '$130,000 - $190,000'
  },
  {
    title: 'Data Analyst',
    skills: ['SQL', 'Python', 'Tableau', 'Excel', 'PowerBI', 'Statistics', 'R', 'Data Visualization'],
    experience: '1-3 years',
    salary: '$70,000 - $100,000'
  },
  {
    title: 'Product Manager',
    skills: ['Product Management', 'Agile', 'Scrum', 'User Research', 'Roadmapping', 'Analytics', 'JIRA'],
    experience: '3-5 years',
    salary: '$110,000 - $160,000'
  },
  {
    title: 'UX Designer',
    skills: ['Figma', 'Sketch', 'Adobe XD', 'User Research', 'Prototyping', 'Wireframing', 'Design Systems'],
    experience: '2-4 years',
    salary: '$80,000 - $120,000'
  },
  {
    title: 'UI Designer',
    skills: ['Figma', 'Adobe Creative Suite', 'CSS', 'Prototyping', 'Visual Design', 'Typography', 'Color Theory'],
    experience: '1-3 years',
    salary: '$70,000 - $100,000'
  },
  {
    title: 'Cloud Architect',
    skills: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform', 'Cloud Security', 'Architecture', 'Python'],
    experience: '5+ years',
    salary: '$150,000 - $220,000'
  },
  {
    title: 'Security Engineer',
    skills: ['Cybersecurity', 'Penetration Testing', 'SIEM', 'Firewalls', 'Encryption', 'Python', 'Linux', 'Networking'],
    experience: '3-5 years',
    salary: '$120,000 - $170,000'
  },
  {
    title: 'QA Engineer',
    skills: ['Selenium', 'JUnit', 'Test Automation', 'API Testing', 'JavaScript', 'Python', 'CI/CD', 'Agile'],
    experience: '2-4 years',
    salary: '$70,000 - $110,000'
  },
  {
    title: 'Mobile Developer (iOS)',
    skills: ['Swift', 'iOS', 'Objective-C', 'Xcode', 'Core Data', 'REST APIs', 'Firebase', 'UIKit'],
    experience: '2-4 years',
    salary: '$90,000 - $140,000'
  },
  {
    title: 'Mobile Developer (Android)',
    skills: ['Kotlin', 'Java', 'Android', 'Jetpack', 'Firebase', 'REST APIs', 'MVVM', 'Gradle'],
    experience: '2-4 years',
    salary: '$90,000 - $140,000'
  },
  {
    title: 'Blockchain Developer',
    skills: ['Solidity', 'Ethereum', 'Web3', 'JavaScript', 'Smart Contracts', 'DeFi', 'NFT', 'Node.js'],
    experience: '2-5 years',
    salary: '$100,000 - $180,000'
  },
  {
    title: 'Technical Lead',
    skills: ['JavaScript', 'System Design', 'AWS', 'Leadership', 'Agile', 'Architecture', 'Mentoring', 'CI/CD'],
    experience: '5+ years',
    salary: '$150,000 - $200,000'
  },
  {
    title: 'Engineering Manager',
    skills: ['Leadership', 'Agile', 'Scrum', 'Project Management', 'Technical Architecture', 'Hiring', 'Mentoring'],
    experience: '5+ years',
    salary: '$160,000 - $220,000'
  },
  {
    title: 'Site Reliability Engineer',
    skills: ['Linux', 'Python', 'AWS', 'Kubernetes', 'Monitoring', 'Incident Response', 'Automation', 'Docker'],
    experience: '3-5 years',
    salary: '$130,000 - $180,000'
  },
  {
    title: 'Database Administrator',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Database Design', 'Performance Tuning', 'Backup', 'Security'],
    experience: '3-5 years',
    salary: '$100,000 - $150,000'
  },
  {
    title: 'Business Analyst',
    skills: ['SQL', 'Excel', 'Data Analysis', 'Business Intelligence', 'Requirements Gathering', 'Communication'],
    experience: '2-4 years',
    salary: '$70,000 - $100,000'
  },
  {
    title: 'Solutions Architect',
    skills: ['AWS', 'Solution Architecture', 'System Design', 'Cloud Security', 'Kubernetes', 'Enterprise Software'],
    experience: '5+ years',
    salary: '$140,000 - $200,000'
  },
  {
    title: 'Python Developer',
    skills: ['Python', 'Django', 'Flask', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS', 'REST APIs'],
    experience: '2-4 years',
    salary: '$90,000 - $140,000'
  },
  {
    title: 'Java Developer',
    skills: ['Java', 'Spring Boot', 'Microservices', 'Maven', 'JUnit', 'AWS', 'PostgreSQL', 'Kafka'],
    experience: '3-5 years',
    salary: '$100,000 - $150,000'
  },
  {
    title: 'C++ Developer',
    skills: ['C++', 'STL', 'Algorithms', 'Data Structures', 'Multithreading', 'Performance Optimization', 'Linux'],
    experience: '3-5 years',
    salary: '$110,000 - $160,000'
  },
  {
    title: 'Go Developer',
    skills: ['Go', 'Microservices', 'Docker', 'Kubernetes', 'REST APIs', 'gRPC', 'PostgreSQL', 'Redis'],
    experience: '2-4 years',
    salary: '$100,000 - $150,000'
  },
  {
    title: 'Rust Developer',
    skills: ['Rust', 'Systems Programming', 'WebAssembly', 'Memory Management', 'Concurrency', 'Cargo'],
    experience: '2-5 years',
    salary: '$110,000 - $170,000'
  },
  {
    title: 'Salesforce Developer',
    skills: ['Salesforce', 'Apex', 'Visualforce', 'Lightning', 'SOQL', 'REST API', 'Integration', 'CRM'],
    experience: '2-4 years',
    salary: '$90,000 - $140,000'
  },
  {
    title: 'SAP Developer',
    skills: ['SAP', 'ABAP', 'SAP UI5', 'OData', 'SAP Fiori', 'SAP HANA', 'Integration', 'ERP'],
    experience: '3-5 years',
    salary: '$100,000 - $150,000'
  },
  {
    title: 'BI Developer',
    skills: ['Tableau', 'Power BI', 'SQL', 'ETL', 'Data Warehousing', 'SSIS', 'Python', 'Business Intelligence'],
    experience: '2-4 years',
    salary: '$80,000 - $120,000'
  },
  {
    title: 'Game Developer',
    skills: ['Unity', 'C#', 'Unreal', 'C++', 'Game Physics', '3D Graphics', 'Game Design', 'Mobile'],
    experience: '2-5 years',
    salary: '$80,000 - $130,000'
  },
  {
    title: 'AR/VR Developer',
    skills: ['Unity', 'Unreal', 'C#', 'C++', 'AR', 'VR', '3D Graphics', 'Computer Vision'],
    experience: '2-4 years',
    salary: '$90,000 - $150,000'
  },
  {
    title: 'IoT Developer',
    skills: ['Python', 'Arduino', 'Raspberry Pi', 'MQTT', 'IoT Protocols', 'Embedded Systems', 'AWS IoT', 'Sensors'],
    experience: '2-4 years',
    salary: '$90,000 - $140,000'
  },
  {
    title: 'Systems Engineer',
    skills: ['Linux', 'Python', 'Bash', 'Automation', 'VMware', 'AWS', 'Networking', 'Troubleshooting'],
    experience: '2-4 years',
    salary: '$80,000 - $120,000'
  },
  {
    title: 'Network Engineer',
    skills: ['Cisco', 'Networking', 'Firewalls', 'VPN', 'TCP/IP', 'DNS', 'Load Balancing', 'Security'],
    experience: '2-5 years',
    salary: '$80,000 - $130,000'
  },
  {
    title: 'Hardware Engineer',
    skills: ['PCB Design', 'Embedded Systems', 'C', 'Verilog', 'FPGA', 'Schematics', 'Signal Processing'],
    experience: '3-5 years',
    salary: '$90,000 - $140,000'
  },
  {
    title: 'Embedded Software Engineer',
    skills: ['C', 'C++', 'Embedded Systems', 'RTOS', 'Microcontrollers', 'ARM', 'I2C', 'SPI'],
    experience: '2-5 years',
    salary: '$90,000 - $140,000'
  },
  {
    title: 'Technical Writer',
    skills: ['Technical Writing', 'Documentation', 'API Documentation', 'Markdown', 'Git', 'Editing', 'Research'],
    experience: '1-3 years',
    salary: '$60,000 - $90,000'
  },
  {
    title: 'Scrum Master',
    skills: ['Scrum', 'Agile', 'JIRA', 'Kanban', 'Facilitation', 'Coaching', 'Sprint Planning'],
    experience: '2-4 years',
    salary: '$80,000 - $120,000'
  },
  {
    title: 'Project Manager',
    skills: ['Project Management', 'PMP', 'Agile', 'Scrum', 'Risk Management', 'Stakeholder Management', 'JIRA'],
    experience: '3-6 years',
    salary: '$90,000 - $140,000'
  },
];

// Sample job descriptions
const descriptions = [
  'We are looking for a talented and motivated professional to join our team. You will work on cutting-edge projects and collaborate with brilliant minds across the organization.',
  'Join our dynamic team and help build the future of technology. You will be responsible for designing, developing, and maintaining high-quality software solutions.',
  'We need an experienced professional to lead technical initiatives and drive innovation. You will work closely with cross-functional teams to deliver exceptional results.',
  'This is an exciting opportunity to work on challenging problems and make a real impact. You will have the chance to learn new technologies and grow your career.',
  'We are seeking a passionate individual who loves solving complex problems. You will be part of a collaborative team that values innovation and excellence.',
  'Join us to work on world-class products used by millions of users. You will have ownership of critical features and the opportunity to make a significant impact.',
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
        phone: `+1-555-${String(1000 + i).padStart(4, '0')}`,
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
      
      // Create 2-5 jobs per company
      const numJobs = Math.floor(Math.random() * 4) + 2;
      
      for (let j = 0; j < numJobs; j++) {
        const jobTemplate = jobData[Math.floor(Math.random() * jobData.length)];
        const description = descriptions[Math.floor(Math.random() * descriptions.length)];
        
        const job = new Job({
          title: jobTemplate.title,
          description: `${description} As a ${jobTemplate.title} at ${company.name}, you will be responsible for developing innovative solutions and working with cutting-edge technologies.`,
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
      ['Flutter', 'Dart', 'Firebase', 'Mobile Development'],
      ['Swift', 'iOS', 'Objective-C', 'Xcode'],
      ['Kotlin', 'Android', 'Jetpack', 'Firebase'],
    ];

    const jobSeekers = [];
    const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Avery', 'Quinn', 'Cameron', 'Drew', 'Jamie', 'Reese', 'Parker', 'Sage', 'Blake', 'Dakota', 'Finley', 'Hayden', 'Logan', 'Peyton'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];

    for (let i = 0; i < 100; i++) {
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
        phone: `+1-555-${String(2000 + i).padStart(4, '0')}`,
        location: ['New York, NY', 'San Francisco, CA', 'Seattle, WA', 'Austin, TX', 'Boston, MA', 'Chicago, IL', 'Los Angeles, CA', 'Denver, CO', 'Portland, OR', 'Miami, FL'][Math.floor(Math.random() * 10)],
        bio: 'Experienced professional looking for new opportunities',
        experience: ['0-1 years', '1-3 years', '3-5 years', '5+ years'][Math.floor(Math.random() * 4)],
        education: ['Bachelor\'s Degree', 'Master\'s Degree', 'PhD', 'Bootcamp'][Math.floor(Math.random() * 4)]
      });
      jobSeekers.push(jobSeeker);
    }

    const createdJobSeekers = await User.insertMany(jobSeekers);
    console.log(`Created ${createdJobSeekers.length} job seekers`);

    // Create some applications
    const allJobs = await Job.find().limit(50);
    const applications = [];
    
    for (let i = 0; i < createdJobSeekers.length; i++) {
      const jobSeeker = createdJobSeekers[i];
      // Each job seeker applies to 1-5 jobs
      const numApplications = Math.floor(Math.random() * 5) + 1;
      
      for (let j = 0; j < numApplications; j++) {
        const randomJob = allJobs[Math.floor(Math.random() * allJobs.length)];
        
        const statuses = ['pending', 'reviewed', 'shortlisted', 'rejected'];
        const application = {
          user: jobSeeker._id,
          appliedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
          status: statuses[Math.floor(Math.random() * statuses.length)]
        };
        
        // Add to job's applicants
        if (!randomJob.applicants) {
          randomJob.applicants = [];
        }
        randomJob.applicants.push(application);
        await randomJob.save();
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
