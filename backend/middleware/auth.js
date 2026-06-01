// 🛡️ Authentication Middleware
// This checks if user is logged in before accessing protected routes

const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
  try {
    // 1. Get token from Authorization header
    // Format: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    const authHeader = req.header('Authorization');
    
    if (!authHeader) {
      return res.status(401).json({ 
        error: 'No token provided. Access denied.' 
      });
    }
    
    // Remove "Bearer " prefix
    const token = authHeader.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ 
        error: 'No token provided. Access denied.' 
      });
    }
    
    // 2. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 3. Add user ID to request object
    // Now all route handlers can access req.userId
    req.userId = decoded.userId;
    
    console.log(`✅ Auth: User ${req.userId} authenticated`);
    
    // 4. Continue to next middleware or route handler
    next();
    
  } catch (error) {
    console.log('❌ Auth error:', error.message);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token' });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired. Please login again.' });
    }
    
    res.status(401).json({ error: 'Authentication failed' });
  }
};

module.exports = authMiddleware;
