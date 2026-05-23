// Debug test script to verify authentication flow
const axios = require('axios');
const jwt = require('jsonwebtoken');

const API_URL = 'http://localhost:5000/api';

async function testAuth() {
  console.log('=== Debug Authentication Test ===\n');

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
    console.log('   Token:', loginRes.data.token);
    
    const token = loginRes.data.token;

    // Debug: Verify token manually
    console.log('\n2. Debugging token...');
    const secret = 'jobportal-secret-key-2024';
    const decoded = jwt.verify(token, secret);
    console.log('   Token decoded:', decoded);

    // Test 2: Get Profile (using /api/auth/profile which has inline auth)
    console.log('\n3. Testing GET /api/auth/profile...');
    const profileRes = await axios.get(`${API_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Profile retrieved:', profileRes.data.name, '| Role:', profileRes.data.role);

    // Test 3: Get Dashboard Stats using inline middleware (same as /api/auth/profile)
    console.log('\n4. Testing GET /api/dashboard/stats (with inline auth middleware)...');
    try {
      const statsRes = await axios.get(`${API_URL}/dashboard/stats`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('✅ Dashboard stats:', statsRes.data);
    } catch (err) {
      console.log('❌ Dashboard stats failed:', err.response?.data);
      console.log('   Request headers:', err.config?.headers);
    }

    console.log('\n=== Test Complete ===');
    
  } catch (error) {
    console.error('\n❌ Test Failed!');
    console.error('   Error:', error.message);
    if (error.response) {
      console.error('   Status:', error.response.status);
      console.error('   Data:', JSON.stringify(error.response.data, null, 2));
      console.error('   Headers:', JSON.stringify(error.response.headers, null, 2));
    }
  }
}

testAuth();

