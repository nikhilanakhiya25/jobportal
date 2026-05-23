const { spawn } = require('child_process');
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

// Start the server
console.log('Starting backend server...');
const server = spawn('node', ['server.js'], { 
  cwd: __dirname,
  stdio: 'pipe'
});

server.stdout.on('data', (data) => {
  console.log(`Server: ${data}`);
});

server.stderr.on('data', (data) => {
  console.error(`Server Error: ${data}`);
});

// Wait for server to start, then test
setTimeout(async () => {
  try {
    console.log('\nLogging in as admin...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@jobportal.com',
      password: 'admin123'
    });
    
    const token = loginRes.data.token;
    console.log('Login successful!\n');
    
    // Test stats endpoint
    console.log('Testing /api/admin/stats...');
    const statsRes = await axios.get(`${API_URL}/admin/stats`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('Stats:', statsRes.data);
    
    // Test analytics endpoint
    console.log('\nTesting /api/admin/analytics...');
    const analyticsRes = await axios.get(`${API_URL}/admin/analytics`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('Analytics totalUsers:', analyticsRes.data.totalUsers);
    console.log('Analytics totalJobs:', analyticsRes.data.totalJobs);
    console.log('Analytics totalApplications:', analyticsRes.data.totalApplications);
    
    console.log('\n✅ All backend tests passed!');
    
    // Kill the server
    server.kill();
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
    server.kill();
    process.exit(1);
  }
}, 5000);
