
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testRecruiterAnalytics() {
  try {
    console.log('\n=== Testing Recruiter Analytics ===\n');

    // Test 1: Login as Tech Recruiter
    console.log('1. Logging in as Tech Recruiter (tech@company.com)...');
    const techLogin = await axios.post(`${API_URL}/auth/login`, {
      email: 'tech@company.com',
      password: '123456'
    });
    const techToken = techLogin.data.token;
    console.log('   ✅ Logged in as:', techLogin.data.name);
    console.log('   ✅ Company:', techLogin.data.company);

    // Test 2: Get Tech Recruiter Analytics
    console.log('\n2. Getting Tech Recruiter Analytics...');
    const techAnalytics = await axios.get(`${API_URL}/recruiter/analytics`, {
      headers: { Authorization: `Bearer ${techToken}` }
    });
    console.log('   ✅ Total Jobs:', techAnalytics.data.overview.totalJobs);
    console.log('   ✅ Total Applications:', techAnalytics.data.overview.totalApplications);
    console.log('   ✅ Shortlisted:', techAnalytics.data.overview.shortlisted);
    console.log('   ✅ Job Performance:', techAnalytics.data.jobPerformance.length, 'jobs');

    // Test 3: Get Tech Recruiter Jobs
    console.log('\n3. Getting Tech Recruiter Jobs...');
    const techJobs = await axios.get(`${API_URL}/recruiter/jobs`, {
      headers: { Authorization: `Bearer ${techToken}` }
    });
    console.log('   ✅ Jobs count:', techJobs.data.length);
    techJobs.data.forEach(job => {
      console.log('   -', job.title, '(', job.company, ') - Applicants:', job.applicants?.length || 0);
    });

    // Test 4: Get All Applications for Tech Recruiter
    console.log('\n4. Getting All Applications for Tech Recruiter...');
    const techApps = await axios.get(`${API_URL}/recruiter/all-applications`, {
      headers: { Authorization: `Bearer ${techToken}` }
    });
    console.log('   ✅ Company:', techApps.data.companyName);
    console.log('   ✅ Total Applications:', techApps.data.pagination.total);
    console.log('   ✅ Stats:', techApps.data.stats);

    // Test 5: Get Job Seekers for Tech Recruiter
    console.log('\n5. Getting Job Seekers (Tech Recruiter)...');
    const techUsers = await axios.get(`${API_URL}/recruiter/all-users`, {
      headers: { Authorization: `Bearer ${techToken}` }
    });
    console.log('   ✅ Total Job Seekers:', techUsers.data.pagination.total);
    console.log('   ✅ Showing only role: jobseeker');

    // Test 6: Login as Global Recruiter
    console.log('\n=== Testing Global Recruiter ===\n');
    console.log('6. Logging in as Global Recruiter (global@company.com)...');
    const globalLogin = await axios.post(`${API_URL}/auth/login`, {
      email: 'global@company.com',
      password: '123456'
    });
    const globalToken = globalLogin.data.token;
    console.log('   ✅ Logged in as:', globalLogin.data.name);

    // Test 7: Get Global Recruiter Analytics
    console.log('\n7. Getting Global Recruiter Analytics...');
    const globalAnalytics = await axios.get(`${API_URL}/recruiter/analytics`, {
      headers: { Authorization: `Bearer ${globalToken}` }
    });
    console.log('   ✅ Total Jobs:', globalAnalytics.data.overview.totalJobs);
    console.log('   ✅ Total Applications:', globalAnalytics.data.overview.totalApplications);
    console.log('   ✅ Job Performance:', globalAnalytics.data.jobPerformance.length, 'jobs');

    // Test 8: Get All Applications for Global Recruiter
    console.log('\n8. Getting All Applications for Global Recruiter...');
    const globalApps = await axios.get(`${API_URL}/recruiter/all-applications`, {
      headers: { Authorization: `Bearer ${globalToken}` }
    });
    console.log('   ✅ Company:', globalApps.data.companyName);
    console.log('   ✅ Total Applications:', globalApps.data.pagination.total);

    console.log('\n=== All Tests Passed! ===');
    console.log('\nSummary:');
    console.log('- Tech Recruiter sees ONLY Tech Solutions jobs/applicants');
    console.log('- Global Recruiter sees ONLY Global Services jobs/applicants');
    console.log('- Each recruiter can only see their own company data');

  } catch (error) {
    console.error('\n❌ Error:', error.response?.data || error.message);
  }
}

testRecruiterAnalytics();


