const axios = require('axios');

async function testLogin() {
  try {
    // Test login for jobseeker
    console.log('\n=== Testing Job Seeker Login ===');
    const jobseekerResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'jobseeker@test.com',
      password: '123456'
    });
    console.log('JobSeeker Login Success:', jobseekerResponse.data);
    
    // Test profile with the token
    const profileResponse = await axios.get('http://localhost:5000/api/auth/profile', {
      headers: { Authorization: `Bearer ${jobseekerResponse.data.token}` }
    });
    console.log('Profile fetch success:', profileResponse.data);
    
    // Test login for recruiter
    console.log('\n=== Testing Recruiter Login ===');
    const recruiterResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'recruiter@test.com',
      password: '123456'
    });
    console.log('Recruiter Login Success:', recruiterResponse.data);
    
    // Test login for admin
    console.log('\n=== Testing Admin Login ===');
    const adminResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@test.com',
      password: '123456'
    });
    console.log('Admin Login Success:', adminResponse.data);
    
    console.log('\n✅ All login tests passed!');
  } catch (error) {
    console.error('\n❌ Test failed:', error.response?.data || error.message);
  }
}

testLogin();

