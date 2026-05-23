const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testRecruiterAllData() {
  console.log('=== Testing Recruiter All Users & Applications ===\n');

  try {
    // Step 1: Login as recruiter
    console.log('1. Logging in as recruiter...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'recruiter@test.com',
      password: '123456'
    });
    
    const token = loginRes.data.token;
    console.log('✅ Logged in successfully');
    console.log('   User role:', loginRes.data.role);
    console.log('');

    // Step 2: Get all users
    console.log('2. Testing GET /api/recruiter/all-users');
    const usersRes = await axios.get(`${API_URL}/recruiter/all-users?limit=5`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    console.log('✅ Got all users!');
    console.log('   Total users:', usersRes.data.pagination.total);
    console.log('   Users returned:', usersRes.data.users.length);
    
    if (usersRes.data.users.length > 0) {
      console.log('   Sample user:', usersRes.data.users[0].name, '-', usersRes.data.users[0].role);
    }
    console.log('');

    // Step 3: Get all applications
    console.log('3. Testing GET /api/recruiter/all-applications');
    const appsRes = await axios.get(`${API_URL}/recruiter/all-applications?limit=5`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    console.log('✅ Got all applications!');
    console.log('   Total applications:', appsRes.data.pagination.total);
    console.log('   Applications returned:', appsRes.data.applications.length);
    
    if (appsRes.data.stats) {
      console.log('   Status breakdown:');
      appsRes.data.stats.forEach(s => {
        console.log(`     - ${s.status}: ${s.count}`);
      });
    }
    console.log('');

    // Step 4: Test filtering by role
    console.log('4. Testing filtered users (jobseekers only)');
    const jobseekersRes = await axios.get(`${API_URL}/recruiter/all-users?role=jobseeker&limit=3`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Got jobseeker users:', jobseekersRes.data.users.length);
    console.log('');

    // Step 5: Test filtering by status
    console.log('5. Testing filtered applications (pending only)');
    const pendingAppsRes = await axios.get(`${API_URL}/recruiter/all-applications?status=pending&limit=3`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Got pending applications:', pendingAppsRes.data.applications.length);
    console.log('');

    console.log('========================================');
    console.log('✅ ALL TESTS PASSED!');
    console.log('Recruiters can now see all users and applications!');
    console.log('========================================');

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

testRecruiterAllData();

