const axios = require('axios');
const API_URL = 'http://localhost:5000/api';

async function test() {
  // Login as recruiter
  const loginRes = await axios.post(API_URL + '/auth/login', { email: 'recruiter@test.com', password: '123456' });
  const token = loginRes.data.token;
  console.log('Recruiter:', loginRes.data.name, loginRes.data.role);
  
  // Test analytics
  try {
    const res = await axios.get(API_URL + '/recruiter/analytics', 
      { headers: { Authorization: 'Bearer ' + token } }
    );
    console.log('\n=== ANALYTICS ===');
    console.log(JSON.stringify(res.data, null, 2));
  } catch(e) {
    console.log('Analytics Error:', e.response?.status, e.response?.data);
  }
  
  // Test company
  try {
    const res = await axios.get(API_URL + '/recruiter/company', 
      { headers: { Authorization: 'Bearer ' + token } }
    );
    console.log('\n=== COMPANY ===');
    console.log(JSON.stringify(res.data, null, 2));
  } catch(e) {
    console.log('Company Error:', e.response?.status, e.response?.data);
  }
  
  // Test jobs
  try {
    const res = await axios.get(API_URL + '/recruiter/jobs', 
      { headers: { Authorization: 'Bearer ' + token } }
    );
    console.log('\n=== JOBS ===');
    console.log(JSON.stringify(res.data, null, 2));
  } catch(e) {
    console.log('Jobs Error:', e.response?.status, e.response?.data);
  }
}

test();
