const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function test() {
  try {
    // Test 1: Login as JobSeeker
    console.log('\n=== Test 1: JobSeeker Login ===');
    const jobseekerLogin = await axios.post(`${BASE_URL}/api/auth/login`, {
      email: 'jobseeker@test.com',
      password: '123456'
    });
    console.log('✅ JobSeeker Login:', jobseekerLogin.data.role);
    const jsToken = jobseekerLogin.data.token;
    console.log('Token:', jsToken);

    // Debug: verify token locally
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(jsToken, 'jobportal-secret-key-2024');
    console.log('✅ Token decoded:', decoded);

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

    console.log('\n✅ ALL TESTS PASSED!');
  } catch (error) {
    console.error('\n❌ Test Failed:', error.response?.data || error.message);
  }
}

test();

