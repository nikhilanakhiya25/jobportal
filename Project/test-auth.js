// Test script to verify authentication flow
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testAuth() {
  console.log('=== Testing Authentication Flow ===\n');

  try {
    // Test 1: Login as jobseeker
    console.log('1. Testing Login as Job Seeker...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'jobseeker@test.com',
      password: '123456'
    });
    
    console.log('✅ Login successful!');
    console.log('   User:', loginRes.data.name);
    console.log('   Role:', loginRes.data.role);
    console.log('   Token:', loginRes.data.token.substring(0, 50) + '...');
    
    const token = loginRes.data.token;

    // Test 2: Get Profile
    console.log('\n2. Testing GET /api/auth/profile...');
    const profileRes = await axios.get(`${API_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Profile retrieved:', profileRes.data.name, '| Role:', profileRes.data.role);

    // Test 3: Get Dashboard Stats
    console.log('\n3. Testing GET /api/dashboard/stats...');
    const statsRes = await axios.get(`${API_URL}/dashboard/stats`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Dashboard stats:', statsRes.data);

    // Test 4: Get My Applications
    console.log('\n4. Testing GET /api/dashboard/my-applications...');
    const appsRes = await axios.get(`${API_URL}/dashboard/my-applications`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Applications:', appsRes.data.length);

    // Test 5: Get Recommendations
    console.log('\n5. Testing GET /api/dashboard/recommendations...');
    const recRes = await axios.get(`${API_URL}/dashboard/recommendations`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Recommendations:', recRes.data.length);

    console.log('\n=== All Authentication Tests Passed! ===');
    
  } catch (error) {
    console.error('\n❌ Test Failed!');
    console.error('   Error:', error.response?.data?.message || error.message);
    if (error.response) {
      console.error('   Status:', error.response.status);
      console.error('   Data:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

// Test as Admin
async function testAdminAuth() {
  console.log('\n\n=== Testing Admin Authentication ===\n');

  try {
    console.log('1. Testing Login as Admin...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@test.com',
      password: '123456'
    });
    
    console.log('✅ Admin Login successful!');
    console.log('   User:', loginRes.data.name);
    console.log('   Role:', loginRes.data.role);
    
    const token = loginRes.data.token;

    // Test Admin Stats
    console.log('\n2. Testing GET /api/admin/stats...');
    const statsRes = await axios.get(`${API_URL}/admin/stats`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Admin stats retrieved:', statsRes.data);

    console.log('\n=== Admin Authentication Test Passed! ===');
    
  } catch (error) {
    console.error('\n❌ Admin Test Failed!');
    console.error('   Error:', error.response?.data?.message || error.message);
  }
}

// Test as Recruiter
async function testRecruiterAuth() {
  console.log('\n\n=== Testing Recruiter Authentication ===\n');

  try {
    console.log('1. Testing Login as Recruiter...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'recruiter@test.com',
      password: '123456'
    });
    
    console.log('✅ Recruiter Login successful!');
    console.log('   User:', loginRes.data.name);
    console.log('   Role:', loginRes.data.role);
    
    const token = loginRes.data.token;

    // Test Recruiter Jobs
    console.log('\n2. Testing GET /api/recruiter/jobs...');
    const jobsRes = await axios.get(`${API_URL}/recruiter/jobs`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Recruiter jobs retrieved:', jobsRes.data.length);

    // Test Recruiter Analytics
    console.log('\n3. Testing GET /api/recruiter/analytics...');
    const analyticsRes = await axios.get(`${API_URL}/recruiter/analytics`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Recruiter analytics retrieved');

    console.log('\n=== Recruiter Authentication Test Passed! ===');
    
  } catch (error) {
    console.error('\n❌ Recruiter Test Failed!');
    console.error('   Error:', error.response?.data?.message || error.message);
  }
}

// Run all tests
(async () => {
  await testAuth();
  await testAdminAuth();
  await testRecruiterAuth();
})();

