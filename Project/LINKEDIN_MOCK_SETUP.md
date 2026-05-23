# LinkedIn Mock Server Setup Guide

## 🚀 Quick Start - Fully Working LinkedIn Login

This guide will help you set up a **fully functional LinkedIn login** using a mock OAuth server. No real LinkedIn credentials needed!

## 📋 Prerequisites

- Node.js installed
- Your backend server running on port 5000
- Your frontend server running on port 3000

## 🔧 Step 1: Configure Environment Variables

### Backend `.env` file:
```env
# Add or update these lines
LINKEDIN_CLIENT_ID=mock_client_id
LINKEDIN_CLIENT_SECRET=mock_client_secret
```

### Frontend `.env` file:
```env
# Add or update these lines
REACT_APP_LINKEDIN_CLIENT_ID=mock_client_id
REACT_APP_LINKEDIN_REDIRECT_URI=http://localhost:3000/linkedin/callback
```

## 🖥️ Step 2: Start the Mock LinkedIn Server

Open a new terminal and run:
```bash
node mock-linkedin-server.js
```

You should see:
```
🚀 Mock LinkedIn OAuth Server Running!
Server: http://localhost:9999
```

## 🔄 Step 3: Update Backend to Use Mock Server

Edit `backend/controllers/linkedinController.js` and change the LinkedIn URLs:

```javascript
// Replace these URLs:
const LINKEDIN_AUTH_URL = 'http://localhost:9999/oauth/v2/authorization';
const LINKEDIN_TOKEN_URL = 'http://localhost:9999/oauth/v2/accessToken';
const LINKEDIN_PROFILE_URL = 'http://localhost:9999/v2/me';
const LINKEDIN_EMAIL_URL = 'http://localhost:9999/v2/emailAddress';
```

## 🧪 Step 4: Test the Integration

1. **Start your backend server** (if not running):
   ```bash
   cd backend
   npm start
   ```

2. **Start your frontend server** (if not running):
   ```bash
   cd frontend
   npm start
   ```

3. **Go to** http://localhost:3000/login

4. **Click "Continue with LinkedIn"**

5. **You should be logged in successfully!**

## ✅ What Works

- ✅ LinkedIn button on Login page
- ✅ LinkedIn button on Signup page
- ✅ OAuth flow (popup → authorization → callback)
- ✅ User profile retrieval
- ✅ JWT token generation
- ✅ Automatic redirect to dashboard
- ✅ User data stored in localStorage

## 🎯 Mock User Details

When you log in with the mock server, you'll get:
- **Name**: John Doe
- **Email**: john.doe@linkedin.com
- **Role**: jobseeker
- **LinkedIn Profile**: https://www.linkedin.com/in/johndoe

## 🛑 To Stop the Mock Server

Press `Ctrl+C` in the terminal where `mock-linkedin-server.js` is running.

## 🔗 API Endpoints (Mock Server)

- `GET  /oauth/v2/authorization` - OAuth authorization
- `POST /oauth/v2/accessToken` - Token exchange
- `GET  /v2/me` - User profile
- `GET  /v2/emailAddress` - User email
- `GET  /health` - Health check

## 🐛 Troubleshooting

### "Invalid client_id" error
- Make sure the mock server is running on port 9999
- Verify your .env files have `mock_client_id`

### "Cannot connect to LinkedIn" error
- Check that the mock server is running
- Verify the URLs in `linkedinController.js` point to `localhost:9999`

### Button not showing
- Check browser console for errors
- Verify `REACT_APP_LINKEDIN_CLIENT_ID` is set in frontend/.env

## 📝 Next Steps

Once you've tested with the mock server, you can:

1. Get real LinkedIn credentials from https://developer.linkedin.com/
2. Update your .env files with real credentials
3. Change the URLs back to LinkedIn's production endpoints
4. Stop the mock server

The integration will work exactly the same way with real LinkedIn!
