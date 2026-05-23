// Test script to verify admin analytics endpoint
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testAnalytics() {
  try {
    // First, login as admin
    console.log('Logging in as admin...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@jobportal.com',
      password: 'admin123'
    });
    
    const token = loginRes.data.token;
    console.log('Login successful!\n');
    
    // Now get analytics
    console.log('Fetching analytics data...');
    const analyticsRes = await axios.get(`${API_URL}/admin/analytics`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    const data = analyticsRes.data;
    
    console.log('=== ANALYTICS DATA ===\n');
    console.log('Total Users:', data.totalUsers);
    console.log('Total Jobs:', data.totalJobs);
    console.log('Total Applications:', data.totalApplications);
    console.log('Active Jobs:', data.activeJobs);
    console.log('Pending Jobs:', data.pendingJobs);
    console.log('Blocked Users:', data.blockedUsers);
    console.log('\n--- Skill Demand (Top 10) ---');
    if (data.skillDemand && data.skillDemand.length > 0) {
      data.skillDemand.slice(0, 10).forEach(s => console.log(`  ${s.skill}: ${s.count} jobs`));
    }
    console.log('\n--- User Skills (Top 10) ---');
    if (data.userSkills && data.userSkills.length > 0) {
      data.userSkills.slice(0, 10).forEach(s => console.log(`  ${s.skill}: ${s.count} users`));
    }
    console.log('\n--- Top Companies ---');
    if (data.topCompanies && data.topCompanies.length > 0) {
      data.topCompanies.slice(0, 5).forEach(c => console.log(`  ${c.name}: ${c.jobCount} jobs`));
    }
    console.log('\n--- Location Distribution ---');
    if (data.locationDistribution) {
      Object.keys(data.locationDistribution).slice(0, 5).forEach(loc => console.log(`  ${loc}: ${data.locationDistribution[loc]}`));
    }
    console.log('\n✅ Analytics endpoint is working correctly!');
    
  } catch (error) {
    console.error('Error:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
    if (error.request) {
      console.error('No response received from server');
    }
  }
}

testAnalytics();
