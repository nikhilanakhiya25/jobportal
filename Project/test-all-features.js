const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testAllFeatures() {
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

    // Test 5: JobSeeker Dashboard Data
    console.log('\n=== Test 5: JobSeeker Dashboard Data ===');
    const myApps = await axios.get(`${BASE_URL}/api/dashboard/my-applications`, {
      headers: { Authorization: `Bearer ${jsToken}` }
    });
    console.log('✅ My Applications:', myApps.data.length);
    
    const recommendations = await axios.get(`${BASE_URL}/api/dashboard/recommendations`, {
      headers: { Authorization: `Bearer ${jsToken}` }
    });
    console.log('✅ Recommendations:', recommendations.data.length);

    // Test 6: Login as Recruiter
    console.log('\n=== Test 6: Recruiter Login ===');
    const recruiterLogin = await axios.post(`${BASE_URL}/api/auth/login`, {
      email: 'recruiter@test.com',
      password: '123456'
    });
    console.log('✅ Recruiter Login:', recruiterLogin.data.role);
    const recToken = recruiterLogin.data.token;

    // Test 7: Recruiter Analytics
    console.log('\n=== Test 7: Recruiter Analytics ===');
    const recAnalytics = await axios.get(`${BASE_URL}/api/recruiter/analytics`, {
      headers: { Authorization: `Bearer ${recToken}` }
    });
    console.log('✅ Recruiter Analytics:', JSON.stringify(recAnalytics.data.overview || recAnalytics.data));

    // Test 8: Recruiter Jobs
    console.log('\n=== Test 8: Recruiter Jobs ===');
    const recJobs = await axios.get(`${BASE_URL}/api/recruiter/jobs`, {
      headers: { Authorization: `Bearer ${recToken}` }
    });
    console.log('✅ Recruiter Jobs:', recJobs.data.length || 0);

    // Test 9: Login as Admin
    console.log('\n=== Test 9: Admin Login ===');
    const adminLogin = await axios.post(`${BASE_URL}/api/auth/login`, {
      email: 'admin@test.com',
      password: '123456'
    });
    console.log('✅ Admin Login:', adminLogin.data.role);
    const adminToken = adminLogin.data.token;

    // Test 10: Admin Stats
    console.log('\n=== Test 10: Admin Stats ===');
    const adminStats = await axios.get(`${BASE_URL}/api/admin/stats`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log('✅ Admin Stats:', JSON.stringify(adminStats.data));

    // Test 11: Admin Analytics
    console.log('\n=== Test 11: Admin Analytics ===');
    const adminAnalytics = await axios.get(`${BASE_URL}/api/admin/analytics`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log('✅ Admin Analytics: OK');

    // Test 12: Admin Manage Users
    console.log('\n=== Test 12: Admin Manage Users ===');
    const adminUsers = await axios.get(`${BASE_URL}/api/admin/users`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log('✅ Admin Users:', adminUsers.data.total || adminUsers.data.length || 0);

    console.log('\n✅ ALL TESTS PASSED!');
    console.log('\n📋 Summary:');
    console.log('  - JobSeeker: Login ✅, Profile ✅, Dashboard ✅, Jobs ✅');
    console.log('  - Recruiter: Login ✅, Analytics ✅, Jobs ✅');
    console.log('  - Admin: Login ✅, Stats ✅, Analytics ✅, Users ✅');
  } catch (error) {
    console.error('\n❌ Test Failed:', error.response?.data || error.message);
  }
}

testAllFeatures();

