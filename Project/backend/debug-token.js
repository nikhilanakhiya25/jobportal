const jwt = require('jsonwebtoken');

// Test token that was generated
const testToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5YWE1N2UzMTkyYjE2MTMyN2IwYjFiMiIsImVtYWlsIjoiam9ic2Vla2VyQHRlc3QuY29tIiwicm9sZSI6ImpvYnNlZWtlciIsImlhdCI6MTc3Mjc3MTMwMCwiZXhwIjoxNzc1MzYzMzAwfQ.AqSN0x_BKm7TTbYHyGxwz5Al1zcNa8Y-mhfkuS1DJEEg';

const secret = 'jobportal-secret-key-2024';

try {
  const decoded = jwt.verify(testToken, secret);
  console.log('✅ Token verified successfully!');
  console.log('Decoded payload:', decoded);
} catch (error) {
  console.log('❌ Token verification failed:', error.message);
}

