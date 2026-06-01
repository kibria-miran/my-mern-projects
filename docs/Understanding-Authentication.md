# 🔐 Understanding Authentication

## 🤔 What is Authentication?

**Authentication** = Proving you are who you say you are

Real-world examples:
- 🏠 Using a key to unlock your house
- 🎫 Showing your ticket at a concert
- 🪪 Showing ID at airport security

In web apps:
- 📝 Register (create account)
- 🔐 Login (prove it's you)
- 🎫 Get a token (your digital key)
- 🚪 Use token to access protected stuff

## 🎯 Authentication vs Authorization

**Authentication** = "Who are you?"
- Login with email and password
- Prove your identity

**Authorization** = "What can you do?"
- Regular user can edit their own profile
- Admin can edit anyone's profile

**Our app focuses on Authentication!**

## 🔒 Password Security

### ❌ NEVER Store Plain Passwords!

```javascript
// 😱 TERRIBLE! NEVER DO THIS!
const user = {
  email: "alice@email.com",
  password: "mypassword123"  // Anyone with database access can see this!
};
```

### ✅ Always Hash Passwords

**Hashing** = One-way encryption (can't be reversed)

```javascript
// Original password
"mypassword123"

// After hashing (using bcrypt)
"$2b$10$rKjQh3Z8X9YvN2mP5wQ7.eF3gH8jK9lM2nO4pQ6rS8tU0vW2xY4zA"
```

Even if someone steals the database, they can't get the real password!

### How bcrypt Works

```javascript
const bcrypt = require('bcryptjs');

// Hash a password
const password = "mypassword123";
const salt = await bcrypt.genSalt(10);  // Generate random salt
const hashedPassword = await bcrypt.hash(password, salt);

console.log("Original:", password);
console.log("Hashed:", hashedPassword);

// Compare passwords (for login)
const isMatch = await bcrypt.compare("mypassword123", hashedPassword);
console.log("Match:", isMatch);  // true

const isMatch2 = await bcrypt.compare("wrongpassword", hashedPassword);
console.log("Match:", isMatch2);  // false
```

## 🎫 JWT (JSON Web Tokens)

### What is JWT?

Think of JWT as a **concert wristband**:
- You buy a ticket (login)
- Get a wristband (JWT token)
- Show wristband to enter different areas (access protected routes)
- Wristband has info about you (user ID, expiration)

### JWT Structure

A JWT has 3 parts separated by dots:

```
header.payload.signature
```

Example:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMjM0NTY3ODkwIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```

Decoded:
```javascript
// Header
{
  "alg": "HS256",
  "typ": "JWT"
}

// Payload (your data)
{
  "userId": "1234567890",
  "iat": 1516239022,  // Issued at
  "exp": 1516242622   // Expires at
}

// Signature (proves it's not tampered with)
```

### Creating JWT

```javascript
const jwt = require('jsonwebtoken');

// Create token
const token = jwt.sign(
  { userId: user._id },           // Payload (data to store)
  process.env.JWT_SECRET,         // Secret key (keep this safe!)
  { expiresIn: '7d' }             // Token expires in 7 days
);

console.log("Token:", token);
```

### Verifying JWT

```javascript
try {
  // Verify token
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  console.log("User ID:", decoded.userId);
  console.log("Issued at:", new Date(decoded.iat * 1000));
  console.log("Expires at:", new Date(decoded.exp * 1000));
} catch (error) {
  console.log("Invalid token!");
}
```

## 🎮 Registration Flow

### Step-by-Step

```
1. User fills registration form
   ↓
2. Frontend sends data to /api/auth/register
   ↓
3. Backend checks if email already exists
   ↓
4. Hash the password
   ↓
5. Save user to database
   ↓
6. Create JWT token
   ↓
7. Send token back to frontend
   ↓
8. Frontend stores token (localStorage)
   ↓
9. User is now logged in!
```

### Code Example

```javascript
// controllers/authController.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // 1. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already registered" });
    }
    
    // 2. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // 3. Create new user
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });
    
    // 4. Create JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    // 5. Send response
    res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
    
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
```

## 🔐 Login Flow

### Step-by-Step

```
1. User enters email and password
   ↓
2. Frontend sends to /api/auth/login
   ↓
3. Backend finds user by email
   ↓
4. Compare password with hashed password
   ↓
5. If match, create JWT token
   ↓
6. Send token to frontend
   ↓
7. Frontend stores token
   ↓
8. User is logged in!
```

### Code Example

```javascript
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // 1. Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }
    
    // 2. Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" });
    }
    
    // 3. Create JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    // 4. Send response
    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
    
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
```

## 🛡️ Protected Routes

### How It Works

```
1. User makes request to /api/users/profile
   ↓
2. Sends JWT token in header
   ↓
3. Auth middleware intercepts request
   ↓
4. Verifies token
   ↓
5. If valid, adds userId to req object
   ↓
6. Route handler can access req.userId
   ↓
7. Fetch and return user data
```

### Code Example

```javascript
// middleware/auth.js
const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
  try {
    // 1. Get token from header
    // Header format: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: "No token, access denied" });
    }
    
    // 2. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 3. Add user ID to request
    req.userId = decoded.userId;
    
    // 4. Continue to route handler
    next();
    
  } catch (error) {
    res.status(401).json({ error: "Token is not valid" });
  }
};

module.exports = authMiddleware;
```

### Using in Routes

```javascript
const authMiddleware = require('../middleware/auth');

// Public route (no auth needed)
router.get('/public', (req, res) => {
  res.json({ message: "Anyone can see this" });
});

// Protected route (auth required)
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    // req.userId is available thanks to middleware!
    const user = await User.findById(req.userId).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});
```

## 🎨 Frontend Integration

### Storing Token

```javascript
// After successful login/register
const response = await axios.post('/api/auth/login', { email, password });
const { token } = response.data;

// Store in localStorage
localStorage.setItem('token', token);
```

### Sending Token with Requests

```javascript
// Get token from localStorage
const token = localStorage.getItem('token');

// Send with request
const response = await axios.get('/api/users/profile', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

### Logout

```javascript
// Simply remove token
localStorage.removeItem('token');

// Redirect to login page
navigate('/login');
```

## 🧪 Try It Yourself!

### Experiment 1: Test Password Hashing

Create `backend/testAuth.js`:

```javascript
const bcrypt = require('bcryptjs');

async function testHashing() {
  const password = "mypassword123";
  
  // Hash it
  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash(password, salt);
  
  console.log("Original:", password);
  console.log("Hashed:", hashed);
  console.log("Length:", hashed.length);
  
  // Test comparison
  console.log("\nTesting comparisons:");
  console.log("Correct password:", await bcrypt.compare("mypassword123", hashed));
  console.log("Wrong password:", await bcrypt.compare("wrongpassword", hashed));
}

testHashing();
```

### Experiment 2: Test JWT

```javascript
const jwt = require('jsonwebtoken');

const secret = "my-super-secret-key";

// Create token
const token = jwt.sign(
  { userId: "12345", name: "Alice" },
  secret,
  { expiresIn: '1h' }
);

console.log("Token:", token);

// Decode token
const decoded = jwt.verify(token, secret);
console.log("Decoded:", decoded);

// Try with wrong secret
try {
  jwt.verify(token, "wrong-secret");
} catch (error) {
  console.log("Error with wrong secret:", error.message);
}
```

### Experiment 3: Test Auth Flow

Use Postman or curl:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@email.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@email.com","password":"password123"}'

# Access protected route (use token from login response)
curl http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🎓 Key Takeaways

1. **Never store plain passwords** - Always hash with bcrypt
2. **JWT tokens are like digital keys** - Store them securely
3. **Middleware protects routes** - Verify token before allowing access
4. **Token in header** - Send as "Bearer token"
5. **Logout = Remove token** - No need to tell server

## 🔜 What's Next?

You now understand how authentication works! But what about uploading files like profile pictures?

Time to learn about **File Uploads**! Open `Understanding-File-Upload.md` next! 🚀

## 💡 Quick Reference

```javascript
// Hash password
const salt = await bcrypt.genSalt(10);
const hashed = await bcrypt.hash(password, salt);

// Compare password
const isMatch = await bcrypt.compare(password, hashedPassword);

// Create JWT
const token = jwt.sign({ userId }, secret, { expiresIn: '7d' });

// Verify JWT
const decoded = jwt.verify(token, secret);

// Store token (frontend)
localStorage.setItem('token', token);

// Send token (frontend)
headers: { 'Authorization': `Bearer ${token}` }
```

Happy authenticating! 🎉
