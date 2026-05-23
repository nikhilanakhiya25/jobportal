# 🔗 How to Get Real LinkedIn Credentials

## ⚠️ Demo Mode Removed
The demo mode has been removed. Now LinkedIn login **only works with real credentials**. Follow this guide to get your own.

## 📝 Step-by-Step Guide

### Step 1: Create a LinkedIn Developer Account

1. Go to **https://developer.linkedin.com/**
2. Click **"Sign in with LinkedIn"** (top right)
3. Sign in with your personal LinkedIn account
4. Accept the Developer Agreement if prompted

### Step 2: Create a New App

1. Click **"Create App"** button
2. Fill in the app details:
   - **App Name**: `Job Portal` (or your app name)
   - **LinkedIn Page**: Skip this for now (optional)
   - **Privacy Policy URL**: `http://localhost:3000/privacy`
   - **App Logo**: Upload any image (required)

3. Click **"Create App"**

### Step 3: Get Your Credentials

1. In your new app, go to the **"Auth"** tab
2. You'll see:
   - **Client ID** (looks like: `86abcdef12ghijk`)
   - **Client Secret** (click "Show" to reveal it)
3. **Copy these values** - you'll need them!

### Step 4: Add Redirect URL

1. In the **"Auth"** tab, scroll to **"OAuth 2.0 settings"**
2. Under **"Authorized redirect URLs for your app"**, click **"Add redirect URL"**
3. Enter: `http://localhost:3000/linkedin/callback`
4. Click **"Update"**

### Step 5: Enable "Sign In with LinkedIn"

1. Go to the **"Products"** tab
2. Find **"Sign In with LinkedIn using OpenID Connect"**
3. Click **"Request Access"**
4. Fill in the use case form:
   - **Use case**: "I want to allow users to sign in to my application using their LinkedIn account"
   - **App description**: "Job portal application that allows users to sign in with LinkedIn"
5. Click **"Submit"**
6. Wait for approval (usually instant for development)

### Step 6: Configure Your .env Files

#### Backend `.env` (`backend/.env`):
```env
LINKEDIN_CLIENT_ID=86abcdef12ghijk
LINKEDIN_CLIENT_SECRET=your_actual_secret_here
```

#### Frontend `.env` (`frontend/.env`):
```env
REACT_APP_LINKEDIN_CLIENT_ID=86abcdef12ghijk
REACT_APP_LINKEDIN_REDIRECT_URI=http://localhost:3000/linkedin/callback
```

**Replace the values with your actual Client ID and Secret!**

### Step 7: Restart Your Servers

```bash
# Stop current servers (Ctrl+C)

# Restart backend
cd backend
npm start

# Restart frontend (new terminal)
cd frontend
npm start
```

### Step 8: Test It!

1. Go to **http://localhost:3000/login**
2. Click **"Continue with LinkedIn"**
3. You'll be redirected to LinkedIn
4. Sign in with your LinkedIn account
5. Authorize your app
6. You'll be logged in! 🎉

## 🔧 Troubleshooting

### "LinkedIn not configured" message
- Check that `REACT_APP_LINKEDIN_CLIENT_ID` is set in `frontend/.env`
- Make sure there are no spaces around the `=` sign
- Restart the frontend server after updating .env

### "Client authentication failed" error
- Verify your Client ID and Client Secret are correct
- Check that `LINKEDIN_CLIENT_SECRET` is set in `backend/.env`

### "Invalid redirect_uri" error
- Make sure the redirect URL in LinkedIn app matches exactly: `http://localhost:3000/linkedin/callback`
- Check that `REACT_APP_LINKEDIN_REDIRECT_URI` is set correctly

### "Unauthorized scope" error
- Make sure "Sign In with LinkedIn using OpenID Connect" is approved
- The scope should be `openid profile email`

### Can't see "Sign In with LinkedIn" product
- Your app might need to be verified first
- Try refreshing the page
- Or contact LinkedIn Developer Support

## 📋 What Data You'll Get

When users sign in with LinkedIn, your app will receive:
- ✅ First Name
- ✅ Last Name  
- ✅ Email Address
- ✅ LinkedIn Profile Picture (optional)
- ✅ LinkedIn User ID

## 🚀 Next Steps

Once working locally, you can deploy to production:

1. Add production redirect URL to LinkedIn app:
   - `https://yourdomain.com/linkedin/callback`

2. Update environment variables for production

3. Test with real users!

## 💡 Tips

- **Don't share your Client Secret** - keep it private!
- **Never commit .env files** to git
- **Test with multiple LinkedIn accounts** to ensure it works for everyone
- **LinkedIn API has rate limits** - don't make too many requests

## 📞 Need Help?

If you get stuck:
1. Check the browser console for frontend errors
2. Check the backend terminal for server logs
3. Verify each step above carefully
4. Make sure your LinkedIn app settings match exactly

**The integration is ready - you just need to add your credentials!** 🔑
