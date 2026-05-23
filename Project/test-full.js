const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testFullFlow() {
  try {
    // Test 1: Login as JobSeeker
    console.log('\n=== Test 1: JobSeeker Login ===');
    const jobseekerLogin = await axios.post(`${BASE_URL}/api/auth/login`, {
      email: 'jobseeker@test.com',
      password: '123456'
    });
    console.log('✅ JobSeeker Login:', jobseekerLogin.data.role);
    const jsToken = jobseekerLogin.data.token;

    // Test 2: Get Profile
    console.log('\n=== Test 2: Get Profile ===');
    const profile = await axios.get(`${BASE_URL}/api/auth/profile`, {
      headers: { Authorization: `Bearer ${jsToken}` }
    });
    console.log('✅ Profile:', profile.data.name, '-', profile.data.role);

    // Test 3: Dashboard Stats
    console.log('\n=== Test 3: Dashboard Stats ===');
    const dashboard = await axios.get(`${BASE_URL}/api/dashboard/stats`, {
      headers: { Authorization: `Bearer ${jsToken}` }
    });
    console.log('✅ Dashboard Stats:', JSON.stringify(dashboard.data));

    // Test 4: Get Jobs
    console.log('\n=== Test 4: Get Jobs ===');
    const jobs = await axios.get(`${BASE_URL}/api/jobs`, {
      headers: { Authorization: `Bearer ${jsToken}` }
    });
    console.log('✅ Jobs count:', jobs.data.length || jobs.data.total || 0);

    // Test 5: Login as Recruiter
    console.log('\n=== Test 5: Recruiter Login ===');
    const recruiterLogin = await axios.post(`${BASE_URL}/api/auth/login`, {
      email: 'recruiter@test.com',
      password: '123456'
    });
    console.log('✅ Recruiter Login:', recruiterLogin.data.role);
    const recToken = recruiterLogin.data.token;

    // Test 6: Recruiter Dashboard
    console.log('\n=== Test 6: Recruiter Dashboard ===');
    const recDashboard = await axios.get(`${BASE_URL}/api/recruiter/dashboard`, {
      headers: { Authorization: `Bearer ${recToken}` }
    });
    console.log('✅ Recruiter Dashboard:', JSON.stringify(recDashboard.data));

    // Test 7: Login as Admin
    console.log('\n=== Test 7: Admin Login ===');
    const adminLogin = await axios.post(`${BASE_URL}/api/auth/login`, {
      email: 'admin@test.com',
      password: '123456'
    });
    console.log('✅ Admin Login:', adminLogin.data.role);
    const adminToken = adminLogin.data.token;

    // Test 8: Admin Dashboard
    console.log('\n=== Test 8: Admin Dashboard ===');
    const adminDashboard = await axios.get(`${BASE_URL}/api/admin/dashboard`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log('✅ Admin Dashboard:', JSON.stringify(adminDashboard.data));

    console.log('\n✅ ALL TESTS PASSED!');
  } catch (error) {
    console.error('\n❌ Test Failed:', error.response?.data || error.message);
  }
}

testFullFlow();

