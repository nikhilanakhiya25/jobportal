// Debug test script - test with detailed error logging
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testAuth() {
  console.log('=== Detailed Debug Authentication Test ===\n');

  try {
    // Test 1: Login as jobseeker
    console.log('1. Testing Login...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'jobseeker@test.com',
      password: '123456'
    });
    
    const token = loginRes.data.token;
    console.log('   Token (first 50 chars):', token.substring(0, 50));

    // Test 2: Get Profile - works
    console.log('\n2. Testing /api/auth/profile...');
    try {
      const profileRes = await axios.get(`${API_URL}/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('   ✅ Profile works! User:', profileRes.data.name);
    } catch (e) {
      console.log('   ❌ Profile failed:', e.response?.data || e.message);
    }

    // Test 3: Try calling dashboard route directly 
    console.log('\n3. Testing /api/dashboard/stats...');
    try {
      const statsRes = await axios.get(`${API_URL}/dashboard/stats`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('   ✅ Stats works!:', statsRes.data);
    } catch (e) {
      console.log('   ❌ Stats failed:', e.response?.status, e.response?.data);
    }

    // Test 4: Try with full URL (no proxy)
    console.log('\n4. Testing direct call to dashboard...');
    try {
      const response = await axios.get('http://localhost:5000/api/dashboard/stats', {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      console.log('   ✅ Direct call works!:', response.data);
    } catch (e) {
      console.log('   ❌ Direct call failed:', e.response?.status);
      console.log('      Headers sent:', JSON.stringify(e.config?.headers));
    }

    console.log('\n=== Done ===');
    
  } catch (error) {
    console.error('Fatal error:', error.message);
  }
}

testAuth();

