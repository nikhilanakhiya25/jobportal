const axios = require('axios');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// LinkedIn OAuth Configuration
const LINKEDIN_CLIENT_ID = process.env.LINKEDIN_CLIENT_ID;
const LINKEDIN_CLIENT_SECRET = process.env.LINKEDIN_CLIENT_SECRET;

// Check if credentials are configured
if (!LINKEDIN_CLIENT_ID || LINKEDIN_CLIENT_ID.includes('YOUR_')) {
  console.error('❌ LINKEDIN_CLIENT_ID not configured in .env file');
}
if (!LINKEDIN_CLIENT_SECRET || LINKEDIN_CLIENT_SECRET.includes('YOUR_')) {
  console.error('❌ LINKEDIN_CLIENT_SECRET not configured in .env file');
}


// @desc    Handle LinkedIn OAuth callback
// @route   POST /api/auth/linkedin
// @access  Public
const linkedInAuth = async (req, res) => {
  try {
    const { code, redirectUri } = req.body;

    if (!code) {
      return res.status(400).json({ message: 'Authorization code is required' });
    }

    // Step 1: Exchange authorization code for access token
    console.log('🔗 Exchanging code for access token...');
    const tokenResponse = await axios.post('https://www.linkedin.com/oauth/v2/accessToken', null, {
      params: {
        grant_type: 'authorization_code',
        code: code,
        redirect_uri: redirectUri,
        client_id: LINKEDIN_CLIENT_ID,
        client_secret: LINKEDIN_CLIENT_SECRET
      },
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    const accessToken = tokenResponse.data.access_token;
    console.log('✅ Access token received');

    // Step 2: Get user info from LinkedIn using OpenID Connect userinfo endpoint
    console.log('👤 Fetching user info from LinkedIn...');
    const userInfoResponse = await axios.get('https://api.linkedin.com/v2/userinfo', {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });

    const linkedInId = userInfoResponse.data.sub;
    const firstName = userInfoResponse.data.given_name;
    const lastName = userInfoResponse.data.family_name;
    const email = userInfoResponse.data.email;
    const picture = userInfoResponse.data.picture;

    console.log('✅ User info received:', { email, firstName, lastName });


    if (!email) {
      return res.status(400).json({ 
        message: 'Could not retrieve email from LinkedIn',
        hint: 'Make sure your LinkedIn app has email permission enabled'
      });
    }


    // Step 4: Find or create user
    let user = await User.findOne({ email: email });

    if (!user) {
      console.log('👤 Creating new user from LinkedIn data...');
      // Create new user from LinkedIn data
      user = await User.create({
        name: `${firstName} ${lastName}`,
        email: email,
        password: await require('bcryptjs').hash(Math.random().toString(36).slice(-8), 10), // Random password
        role: 'jobseeker', // Default role for LinkedIn users
        accountStatus: 'active',
        linkedInId: linkedInId,
        linkedInProfile: {
          firstName: firstName,
          lastName: lastName,
          profileUrl: `https://www.linkedin.com/in/${linkedInId}`,
          picture: picture
        }
      });
      console.log('✅ New user created:', user._id);
    } else {
      console.log('👤 Updating existing user with LinkedIn info...');
      // Update LinkedIn info for existing user
      user.linkedInId = linkedInId;
      user.linkedInProfile = {
        firstName: firstName,
        lastName: lastName,
        profileUrl: `https://www.linkedin.com/in/${linkedInId}`,
        picture: picture
      };
      await user.save();
      console.log('✅ Existing user updated:', user._id);
    }


    // Step 5: Generate JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || 'jobportal-secret-key-2024',
      { expiresIn: '30d' }
    );

    // Step 6: Return user data and token
    res.json({
      token: token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        skills: user.skills,
        accountStatus: user.accountStatus,
        linkedInProfile: user.linkedInProfile
      }
    });

  } catch (error) {
    console.error('❌ LinkedIn auth error:', error.response?.data || error.message);
    
    // Provide helpful error messages based on common issues
    let errorMessage = 'LinkedIn authentication failed';
    let hint = '';
    
    if (error.response?.status === 401) {
      errorMessage = 'LinkedIn API authentication failed';
      hint = 'Check your LINKEDIN_CLIENT_ID and LINKEDIN_CLIENT_SECRET in backend/.env';
    } else if (error.response?.status === 403) {
      errorMessage = 'LinkedIn API access denied';
      hint = 'Make sure your LinkedIn app has the "Sign In with LinkedIn" product enabled';
    } else if (error.response?.data?.error === 'invalid_redirect_uri') {
      errorMessage = 'Invalid redirect URI';
      hint = 'Add http://localhost:3000/linkedin/callback to your LinkedIn app Authorized Redirect URLs';
    } else if (!LINKEDIN_CLIENT_ID || !LINKEDIN_CLIENT_SECRET) {
      errorMessage = 'LinkedIn credentials not configured';
      hint = 'Set LINKEDIN_CLIENT_ID and LINKEDIN_CLIENT_SECRET in backend/.env file';
    }
    
    res.status(500).json({ 
      message: errorMessage,
      error: error.response?.data?.error || error.message,
      hint: hint,
      status: error.response?.status
    });
  }

};

// @desc    Get LinkedIn profile data (for importing to user profile)
// @route   GET /api/auth/linkedin/profile
// @access  Private
const getLinkedInProfile = async (req, res) => {
  try {
    // This would require storing the LinkedIn access token
    // and making additional API calls to get full profile data
    res.json({ 
      message: 'LinkedIn profile import feature',
      note: 'This requires additional LinkedIn API permissions (r_basicprofile)'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  linkedInAuth,
  getLinkedInProfile
};
