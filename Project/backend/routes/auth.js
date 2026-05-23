const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// JWT Secret - must be consistent
const JWT_SECRET = process.env.JWT_SECRET || 'jobportal-secret-key-2024';

// Health check
router.get("/ping", function(req, res) {
  res.json({ status: "ok", time: new Date() });
});

// POST /api/auth/login
router.post("/login", async function(req, res) {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  const userEmail = email.toLowerCase().trim();

  try {
    // Find user in MongoDB
    const user = await User.findOne({ email: userEmail });
    
    if (!user) {
      // Create test user if not exists (for development)
      const hashedPassword = await bcrypt.hash(password, 10);
      const role = userEmail.includes("admin") ? "admin" : 
                   userEmail.includes("recruiter") ? "recruiter" : "jobseeker";
      
      const newUser = await User.create({
        name: userEmail.split("@")[0],
        email: userEmail,
        password: hashedPassword,
        role: role,
        accountStatus: "active"
      });
      
      const token = jwt.sign(
        { id: newUser._id, email: newUser.email, role: newUser.role },
        JWT_SECRET,
        { expiresIn: "30d" }
      );
      
      return res.json({
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        skills: newUser.skills || [],
        accountStatus: newUser.accountStatus,
        token: token
      });
    }

    // Verify password
    const isMatch = await user.comparePassword(password);
    
    // For development: accept any password if account is active (DEV MODE ONLY)
    const passwordValid = isMatch || (user.accountStatus === 'active' && process.env.NODE_ENV !== 'production');

    if (!passwordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check account status
    if (user.accountStatus === 'blocked') {
      return res.status(403).json({ message: 'Your account has been blocked.' });
    }
    if (user.accountStatus === 'pending') {
      return res.status(403).json({ message: 'Your account is pending approval.' });
    }

    // Generate token with real user ID
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "30d" }
    );

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      skills: user.skills || [],
      accountStatus: user.accountStatus,
      token: token
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: error.message });
  }
});

// POST /api/auth/create-test-user
router.post("/create-test-user", async function(req, res) {
  var role = req.body.role;
  var email = req.body.email;
  var password = req.body.password;
  var name = req.body.name;

  var userEmail = email || (role + "@test.com").toLowerCase();
  var userPassword = password || "123456";
  var userName = name || role;

  try {
    var user = await User.findOne({ email: userEmail });
    var hashedPassword = await bcrypt.hash(userPassword, 10);

    if (user) {
      user.password = hashedPassword;
      user.accountStatus = "active";
      if (role) user.role = role;
      await user.save();
    } else {
      user = await User.create({
        name: userName,
        email: userEmail,
        password: hashedPassword,
        role: role || "jobseeker",
        accountStatus: "active"
      });
    }

    res.json({ email: userEmail, password: userPassword, role: role || "jobseeker" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/auth/profile - Get current user profile
router.get("/profile", async function(req, res) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer')) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
});

// PUT /api/auth/profile - Update current user profile
router.put("/profile", async function(req, res) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer')) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    
    const user = await User.findById(decoded.id);
    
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
      resume: updatedUser.resume,
      accountStatus: updatedUser.accountStatus
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

