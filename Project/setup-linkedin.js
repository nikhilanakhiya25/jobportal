#!/usr/bin/env node

/**
 * LinkedIn Setup Helper Script
 * 
 * This script helps you configure LinkedIn OAuth credentials
 * 
 * Usage: node setup-linkedin.js
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function setupLinkedIn() {
  console.log('\n');
  console.log('========================================');
  console.log('   LinkedIn OAuth Setup Helper');
  console.log('========================================');
  console.log('\n');
  
  console.log('Follow these steps to get your credentials:');
  console.log('1. Go to https://developer.linkedin.com/');
  console.log('2. Sign in with your LinkedIn account');
  console.log('3. Click "Create App"');
  console.log('4. Fill in the app details:');
  console.log('   - App Name: Job Portal');
  console.log('   - Privacy Policy URL: http://localhost:3000/privacy');
  console.log('5. Go to "Auth" tab and add redirect URL:');
  console.log('   http://localhost:3000/linkedin/callback');
  console.log('6. Go to "Products" tab and request "Sign In with LinkedIn"');
  console.log('7. Copy your Client ID and Client Secret');
  console.log('\n');

  const clientId = await question('Enter your LinkedIn Client ID: ');
  const clientSecret = await question('Enter your LinkedIn Client Secret: ');

  if (!clientId || !clientSecret) {
    console.log('\n❌ Error: Both Client ID and Client Secret are required!');
    process.exit(1);
  }

  // Update backend .env
  const backendEnvPath = path.join(__dirname, 'backend', '.env');
  let backendEnv = '';
  
  if (fs.existsSync(backendEnvPath)) {
    backendEnv = fs.readFileSync(backendEnvPath, 'utf8');
  }

  // Remove existing LinkedIn config
  backendEnv = backendEnv.replace(/LINKEDIN_CLIENT_ID=.*/g, '');
  backendEnv = backendEnv.replace(/LINKEDIN_CLIENT_SECRET=.*/g, '');
  
  // Add new config
  backendEnv += `\n# LinkedIn OAuth Configuration\n`;
  backendEnv += `LINKEDIN_CLIENT_ID=${clientId}\n`;
  backendEnv += `LINKEDIN_CLIENT_SECRET=${clientSecret}\n`;

  fs.writeFileSync(backendEnvPath, backendEnv);
  console.log('✅ Backend .env updated');

  // Update frontend .env
  const frontendEnvPath = path.join(__dirname, 'frontend', '.env');
  let frontendEnv = '';
  
  if (fs.existsSync(frontendEnvPath)) {
    frontendEnv = fs.readFileSync(frontendEnvPath, 'utf8');
  }

  // Remove existing LinkedIn config
  frontendEnv = frontendEnv.replace(/REACT_APP_LINKEDIN_CLIENT_ID=.*/g, '');
  frontendEnv = frontendEnv.replace(/REACT_APP_LINKEDIN_REDIRECT_URI=.*/g, '');
  
  // Add new config
  frontendEnv += `\n# LinkedIn OAuth Configuration\n`;
  frontendEnv += `REACT_APP_LINKEDIN_CLIENT_ID=${clientId}\n`;
  frontendEnv += `REACT_APP_LINKEDIN_REDIRECT_URI=http://localhost:3000/linkedin/callback\n`;

  fs.writeFileSync(frontendEnvPath, frontendEnv);
  console.log('✅ Frontend .env updated');

  console.log('\n');
  console.log('========================================');
  console.log('   Setup Complete! 🎉');
  console.log('========================================');
  console.log('\n');
  console.log('Next steps:');
  console.log('1. Restart your backend server: cd backend && npm start');
  console.log('2. Restart your frontend server: cd frontend && npm start');
  console.log('3. Go to http://localhost:3000/login');
  console.log('4. Click "Continue with LinkedIn"');
  console.log('\n');

  rl.close();
}

setupLinkedIn().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
