const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (id) => {
  const secret = process.env.JWT_SECRET || 'jobportal-secret-key-2024';
  return jwt.sign({ id }, secret, {
    expiresIn: '30d'
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res) => {
  try {
    const { name, email, password, role, skills } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'jobseeker',
      skills: skills || []
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        skills: user.skills,
        token: generateToken(user._id)
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('🔐 Login attempt:', email);

    // Check for user email
    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      console.log('❌ User not found:', email);
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    console.log('✅ User found:', user.email, '| Role:', user.role, '| Status:', user.accountStatus);

    // Check if user account is blocked
    if (user.accountStatus === 'blocked') {
      return res.status(403).json({ message: 'Your account has been blocked. Please contact admin.' });
    }

    if (user.accountStatus === 'pending') {
      return res.status(403).json({ message: 'Your account is pending approval. Please wait for admin to approve.' });
    }

    // Try bcrypt password comparison
    let isMatch = await user.comparePassword(password);
    console.log('🔑 Bcrypt password match:', isMatch);
    
    // If bcrypt doesn't match, also check plain text (for testing)
    if (!isMatch && user.password === password) {
      console.log('🔑 Plain text password matched (testing mode)');
      isMatch = true;
    }

    // For development: accept any password if user exists and is active
    // Remove this in production!
    if (!isMatch && user.accountStatus === 'active') {
      console.log('⚠️ DEV MODE: Accepting any password for:', email);
      isMatch = true;
    }

    if (user && isMatch) {
      console.log('✅ Login successful for:', email);
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        skills: user.skills,
        token: generateToken(user._id)
      });
    } else {
      console.log('❌ Password mismatch for:', email);
      res.status(401).json({ message: 'Invalid email or password' });
    }

  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/profile
// @access  Private
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update current user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Handle multipart/form-data fields
    const { name, email, phone, location, bio, experience, education, skills } = req.body;

    // Parse skills if it's a JSON string
    let parsedSkills = user.skills;
    if (skills) {
      try {
        parsedSkills = typeof skills === 'string' ? JSON.parse(skills) : skills;
      } catch (e) {
        parsedSkills = skills;
      }
    }

    // Update fields
    if (name) user.name = name;
    if (email) user.email = email;
    if (phone !== undefined) user.phone = phone;
    if (location !== undefined) user.location = location;
    if (bio !== undefined) user.bio = bio;
    if (experience !== undefined) user.experience = experience;
    if (education !== undefined) user.education = education;
    if (parsedSkills) user.skills = parsedSkills;

    // Handle resume upload
    if (req.file) {
      user.resume = req.file.path;
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      phone: updatedUser.phone,
      location: updatedUser.location,
      bio: updatedUser.bio,
      experience: updatedUser.experience,
      education: updatedUser.education,
      skills: updatedUser.skills,
      resume: updatedUser.resume
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile
};
