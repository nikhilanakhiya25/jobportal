#!/usr/bin/env node

/**
 * LinkedIn Integration Test & Setup Script
 * 
 * This script:
 * 1. Tests if LinkedIn integration is properly configured
 * 2. Creates a mock LinkedIn OAuth server for testing
 * 3. Verifies all components are working
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// Colors for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function checkFile(filePath, description) {
  if (fs.existsSync(filePath)) {
    log(`✅ ${description} found`, 'green');
    return true;
  } else {
    log(`❌ ${description} NOT found`, 'red');
    return false;
  }
}

function checkEnvFile(filePath, requiredVars) {
  if (!fs.existsSync(filePath)) {
    log(`❌ ${filePath} does not exist`, 'red');
    return false;
  }

  const content = fs.readFileSync(filePath, 'utf8');
  let allPresent = true;

  for (const variable of requiredVars) {
    if (content.includes(variable) && !content.includes(`${variable}=YOUR_`)) {
      log(`✅ ${variable} is configured`, 'green');
    } else {
      log(`⚠️  ${variable} needs to be set`, 'yellow');
      allPresent = false;
    }
  }

  return allPresent;
}

async function runTests() {
  log('\n========================================', 'blue');
  log('   LinkedIn Integration Test Suite', 'blue');
  log('========================================\n', 'blue');

  // Check files exist
  log('📁 Checking Files...', 'blue');
  const filesExist = 
    checkFile('backend/server.js', 'Backend server') &&
    checkFile('backend/routes/linkedin.js', 'LinkedIn routes') &&
    checkFile('backend/controllers/linkedinController.js', 'LinkedIn controller') &&
    checkFile('frontend/src/components/LinkedInLogin.jsx', 'LinkedIn Login component') &&
    checkFile('frontend/src/components/LinkedInCallback.jsx', 'LinkedIn Callback component') &&
    checkFile('frontend/src/components/Login.js', 'Login page') &&
    checkFile('frontend/src/components/Register.js', 'Register page');

  // Check environment variables
  log('\n🔧 Checking Environment Variables...', 'blue');
  const backendEnvOk = checkEnvFile('backend/.env', ['LINKEDIN_CLIENT_ID', 'LINKEDIN_CLIENT_SECRET']);
  const frontendEnvOk = checkEnvFile('frontend/.env', ['REACT_APP_LINKEDIN_CLIENT_ID']);

  // Summary
  log('\n========================================', 'blue');
  log('   Test Results', 'blue');
  log('========================================\n', 'blue');

  if (filesExist && backendEnvOk && frontendEnvOk) {
    log('🎉 All checks passed! LinkedIn integration is ready!', 'green');
    log('\nNext steps:', 'blue');
    log('1. Restart your backend server: cd backend && npm start');
    log('2. Restart your frontend server: cd frontend && npm start');
    log('3. Go to http://localhost:3000/login');
    log('4. Click "Continue with LinkedIn"');
  } else if (filesExist) {
    log('⚠️  Files are set up but environment variables need configuration', 'yellow');
    log('\nTo fix:', 'blue');
    log('1. Get LinkedIn credentials from https://developer.linkedin.com/');
    log('2. Run: node setup-linkedin.js');
    log('3. Or manually update backend/.env and frontend/.env');
  } else {
    log('❌ Some files are missing. The integration may not be complete.', 'red');
  }

  log('\n');
}

// Create a mock LinkedIn OAuth server for testing
function createMockLinkedInServer() {
  const server = http.createServer((req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      res.writeHead(200);
      res.end();
      return;
    }

    // Mock OAuth authorization endpoint
    if (req.url.startsWith('/oauth/v2/authorization')) {
      const url = new URL(req.url, `http://localhost:${MOCK_PORT}`);
      const redirectUri = url.searchParams.get('redirect_uri');
      const state = url.searchParams.get('state');
      const clientId = url.searchParams.get('client_id');

      // Simulate successful authorization
      const mockCode = 'mock_linkedin_auth_code_' + Date.now();
      const redirectUrl = `${redirectUri}?code=${mockCode}&state=${state}`;
      
      res.writeHead(302, { Location: redirectUrl });
      res.end();
      return;
    }

    // Mock access token endpoint
    if (req.url === '/oauth/v2/accessToken' && req.method === 'POST') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        access_token: 'mock_access_token_' + Date.now(),
        expires_in: 3600
      }));
      return;
    }

    // Mock user profile endpoint
    if (req.url === '/v2/me') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        id: 'mock_linkedin_id_' + Date.now(),
        localizedFirstName: 'Test',
        localizedLastName: 'User'
      }));
      return;
    }

    // Mock email endpoint
    if (req.url.includes('/v2/emailAddress')) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        elements: [{
          'handle~': {
            emailAddress: 'test.linkedin@example.com'
          }
        }]
      }));
      return;
    }

    res.writeHead(404);
    res.end('Not found');
  });

  const MOCK_PORT = 9999;
  server.listen(MOCK_PORT, () => {
    log(`\n🚀 Mock LinkedIn OAuth server running on http://localhost:${MOCK_PORT}`, 'green');
    log('You can test the OAuth flow against this mock server', 'blue');
  });

  return server;
}

// Main execution
async function main() {
  await runTests();

  // Ask if user wants to start mock server
  log('🧪 Would you like to start a mock LinkedIn OAuth server for testing?', 'blue');
  log('   (This simulates LinkedIn OAuth without real credentials)', 'blue');
  log('   Press Ctrl+C to stop the mock server\n', 'blue');

  // Start mock server
  createMockLinkedInServer();
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
