// 👤 User Controller
// Handles user profile operations

const User = require('../models/User');
const fs = require('fs');
const path = require('path');

// 📖 Get user profile
exports.getProfile = async (req, res) => {
  try {
    console.log('📖 Getting profile for user:', req.userId);
    
    // Find user by ID (from auth middleware)
    const user = await User.findById(req.userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({
      user: user.getPublicProfile()
    });
    
  } catch (error) {
    console.error('❌ Get profile error:', error);
    res.status(500).json({ error: 'Failed to get profile' });
  }
};

// ✏️ Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, bio, age } = req.body;
    
    console.log('✏️ Updating profile for user:', req.userId);
    
    // Build update object (only include provided fields)
    const updateData = {};
    if (name) updateData.name = name;
    if (bio !== undefined) updateData.bio = bio;
    if (age) updateData.age = age;
    
    // Update user
    const user = await User.findByIdAndUpdate(
      req.userId,
      updateData,
      { 
        new: true,           // Return updated document
        runValidators: true  // Run schema validators
      }
    ).select('-password');
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    console.log('✅ Profile updated');
    
    res.json({
      message: 'Profile updated successfully',
      user: user.getPublicProfile()
    });
    
  } catch (error) {
    console.error('❌ Update profile error:', error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: error.message 
      });
    }
    
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

// 📸 Upload avatar
exports.uploadAvatar = async (req, res) => {
  try {
    console.log('📸 Uploading avatar for user:', req.userId);
    
    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({ error: 'Please upload an image' });
    }
    
    console.log('📁 File uploaded:', req.file.filename);
    
    // Get user's current avatar
    const user = await User.findById(req.userId);
    
    if (!user) {
      // Delete uploaded file if user not found
      fs.unlinkSync(req.file.path);
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Delete old avatar (if not default)
    if (user.avatar && user.avatar !== 'uploads/avatars/default.jpg') {
      const oldAvatarPath = path.join(__dirname, '..', user.avatar);
      if (fs.existsSync(oldAvatarPath)) {
        fs.unlinkSync(oldAvatarPath);
        console.log('🗑️ Deleted old avatar');
      }
    }
    
    // Update user's avatar
    user.avatar = req.file.path;
    await user.save();
    
    console.log('✅ Avatar updated');
    
    res.json({
      message: 'Avatar uploaded successfully',
      avatar: user.avatar
    });
    
  } catch (error) {
    console.error('❌ Upload avatar error:', error);
    
    // Delete uploaded file on error
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({ error: 'Failed to upload avatar' });
  }
};
