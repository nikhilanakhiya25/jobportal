# LinkedIn Login Quick Setup Guide

## 🚀 Easy Setup (Recommended)

Run this command to automatically configure everything:
```bash
node setup-linkedin.js
```

This script will:
- Guide you through getting credentials from LinkedIn
- Automatically update your .env files
- Tell you the next steps

## 📋 Manual Setup (Alternative)

### Step 1: Get LinkedIn Credentials

1. **Go to LinkedIn Developer Portal**
   - Visit: https://developer.linkedin.com/
   - Sign in with your LinkedIn account

2. **Create a New App**
   - Click "Create App"
   - App Name: `Job Portal` (or any name)
   - LinkedIn Page: (optional, can skip)
   - Privacy Policy URL: `http://localhost:3000/privacy`
   - App Logo: Upload any image

3. **Configure OAuth Settings**
   - Go to "Auth" tab
   - Add Redirect URL: `http://localhost:3000/linkedin/callback`
   - Note down your **Client ID** and **Client Secret**

4. **Request Product Access**
   - Go to "Products" tab
   - Find "Sign In with LinkedIn"
   - Click "Request Access"
   - Wait for approval (usually instant)

### Step 2: Configure Environment Variables

Create or edit `backend/.env`:
```env
LINKEDIN_CLIENT_ID=your_actual_client_id_here
LINKEDIN_CLIENT_SECRET=your_actual_client_secret_here
```

Create or edit `frontend/.env`:
```env
REACT_APP_LINKEDIN_CLIENT_ID=your_actual_client_id_here
REACT_APP_LINKEDIN_REDIRECT_URI=http://localhost:3000/linkedin/callback
```

### Step 3: Restart Servers

```bash
# Stop current servers (Ctrl+C)

# Restart backend
cd backend
npm start

# In new terminal, restart frontend
cd frontend
npm start
```

### Step 4: Test

1. Go to http://localhost:3000/login
2. Click "Continue with LinkedIn"
3. Authorize the app
4. You should be logged in automatically!

## 🔧 Troubleshooting

### "Invalid client_id" error
- Make sure you copied the correct Client ID from LinkedIn
- Check that .env files are properly configured
- Restart both servers after updating .env

### "Unauthorized scope" error
- You need to request "Sign In with LinkedIn" product
- Go to Products tab in LinkedIn Developer Portal
- Click "Request Access" and wait for approval

### "Invalid redirect_uri" error
- Make sure the redirect URL in LinkedIn matches exactly: `http://localhost:3000/linkedin/callback`
- Check for any typos or extra spaces

### Button not showing
- Check browser console for errors
- Verify that REACT_APP_LINKEDIN_CLIENT_ID is set in frontend/.env
- Restart frontend server

## 📞 Need Help?

If you're still having issues:
1. Check the browser console (F12) for error messages
2. Check the backend terminal for server logs
3. Verify your LinkedIn app settings match this guide exactly

## ✅ What Works Now

- ✅ LinkedIn button on Login page
- ✅ LinkedIn button on Signup page  
- ✅ Automatic user creation from LinkedIn profile
- ✅ JWT token generation
- ✅ Role-based redirects (jobseeker, recruiter, admin)
