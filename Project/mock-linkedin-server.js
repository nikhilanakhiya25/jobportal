const express = require('express');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = 9999;

// Mock user database
const mockUsers = new Map();

// LinkedIn OAuth Authorization Endpoint
app.get('/oauth/v2/authorization', (req, res) => {
  const { response_type, client_id, redirect_uri, state, scope } = req.query;
  
  console.log('🔗 LinkedIn OAuth Request:', {
    response_type,
    client_id,
    redirect_uri,
    state,
    scope
  });

  // Generate mock authorization code
  const code = crypto.randomBytes(16).toString('hex');
  
  // Store mock user data
  mockUsers.set(code, {
    id: 'linkedin_' + crypto.randomBytes(8).toString('hex'),
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@linkedin.com',
    profileUrl: 'https://www.linkedin.com/in/johndoe'
  });

  // Redirect back to callback URL with code
  const redirectUrl = new URL(redirect_uri);
  redirectUrl.searchParams.set('code', code);
  redirectUrl.searchParams.set('state', state);
  
  console.log('✅ Redirecting to:', redirectUrl.toString());
  res.redirect(redirectUrl.toString());
});

// LinkedIn OAuth Access Token Endpoint
app.post('/oauth/v2/accessToken', (req, res) => {
  const { grant_type, code, redirect_uri, client_id, client_secret } = req.body;
  
  console.log('🔑 Token Exchange Request:', {
    grant_type,
    code,
    redirect_uri,
    client_id: client_id ? '***' : undefined,
    client_secret: client_secret ? '***' : undefined
  });

  // Generate mock access token
  const accessToken = crypto.randomBytes(32).toString('hex');
  
  res.json({
    access_token: accessToken,
    expires_in: 3600,
    token_type: 'Bearer'
  });
});

// LinkedIn Profile API
app.get('/v2/me', (req, res) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  res.json({
    id: 'linkedin_' + crypto.randomBytes(8).toString('hex'),
    localizedFirstName: 'John',
    localizedLastName: 'Doe'
  });
});

// LinkedIn Email API
app.get('/v2/emailAddress', (req, res) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  res.json({
    elements: [{
      'handle~': {
        emailAddress: 'john.doe@linkedin.com'
      }
    }]
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Mock LinkedIn OAuth Server Running' });
});

app.listen(PORT, () => {
  console.log(`
🚀 Mock LinkedIn OAuth Server Running!
========================================
Server: http://localhost:${PORT}

Available Endpoints:
- GET  /oauth/v2/authorization  - OAuth authorization
- POST /oauth/v2/accessToken     - Token exchange
- GET  /v2/me                    - User profile
- GET  /v2/emailAddress          - User email
- GET  /health                   - Health check

Test Credentials (for frontend .env):
REACT_APP_LINKEDIN_CLIENT_ID=mock_client_id
REACT_APP_LINKEDIN_REDIRECT_URI=http://localhost:3000/linkedin/callback

Backend .env:
LINKEDIN_CLIENT_ID=mock_client_id
LINKEDIN_CLIENT_SECRET=mock_client_secret
========================================
  `);
});
