# 🛡️ Understanding Middleware

## 🤔 What is Middleware?

Think of middleware as **security checkpoints at an airport**:

1. You arrive at airport (request comes in)
2. Check ticket ✓ (middleware 1)
3. Security scan ✓ (middleware 2)
4. Passport control ✓ (middleware 3)
5. Board plane (reach your route handler)

**Middleware runs BETWEEN the request and your route handler!**

## 🎯 Why Do We Need Middleware?

Imagine you have 10 routes that need authentication. Without middleware:

```javascript
// 😫 Repetitive code!
router.get('/profile', (req, res) => {
  // Check if user is logged in
  if (!req.user) return res.status(401).json({ error: "Not logged in" });
  // Show profile...
});

router.put('/profile', (req, res) => {
  // Check if user is logged in AGAIN
  if (!req.user) return res.status(401).json({ error: "Not logged in" });
  // Update profile...
});

// ... repeat 8 more times 😭
```

With middleware:

```javascript
// 😎 Write once, use everywhere!
router.get('/profile', authMiddleware, (req, res) => {
  // User is already verified! Just show profile
});

router.put('/profile', authMiddleware, (req, res) => {
  // User is already verified! Just update profile
});
```

## 🏗️ How Middleware Works

### The Flow

```
Request → Middleware 1 → Middleware 2 → Route Handler → Response
            ↓                ↓              ↓
         next()          next()        res.json()
```

### The Magic: next()

```javascript
function myMiddleware(req, res, next) {
  console.log("🔍 Middleware running!");
  
  // Do some checks...
  
  // If everything is OK, pass to next middleware/handler
  next();
  
  // If something is wrong, send error and DON'T call next()
  // res.status(400).json({ error: "Something wrong" });
}
```

**Key point:** If you don't call `next()`, the request stops there!

## 🎮 Types of Middleware

### 1. Application-Level Middleware

Runs for EVERY request:

```javascript
// In server.js
app.use((req, res, next) => {
  console.log(`📨 ${req.method} request to ${req.url}`);
  console.log(`⏰ Time: ${new Date().toLocaleString()}`);
  next();
});
```

### 2. Router-Level Middleware

Runs for specific routes:

```javascript
// Only for routes starting with /api/users
router.use((req, res, next) => {
  console.log("🔍 Checking user routes...");
  next();
});
```

### 3. Built-in Middleware

Express provides some useful ones:

```javascript
// Parse JSON bodies
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static('public'));
```

### 4. Third-Party Middleware

From npm packages:

```javascript
const cors = require('cors');

// Enable CORS (Cross-Origin Resource Sharing)
app.use(cors());
```

### 5. Custom Middleware (Our Focus!)

We write these for our specific needs!

## 🔐 Our Authentication Middleware

This is the most important middleware in our app!

```javascript
// middleware/auth.js
const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
  try {
    // 1. Get token from header
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    console.log("🔍 Checking authentication...");
    
    // 2. Check if token exists
    if (!token) {
      return res.status(401).json({ error: "No token, access denied" });
    }
    
    // 3. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Token valid! User ID:", decoded.userId);
    
    // 4. Add user info to request object
    req.userId = decoded.userId;
    
    // 5. Pass to next middleware/handler
    next();
    
  } catch (error) {
    console.log("❌ Token invalid!");
    res.status(401).json({ error: "Token is not valid" });
  }
};

module.exports = authMiddleware;
```

### How It Works Step-by-Step

1. **User logs in** → Gets a JWT token
2. **User makes request** → Sends token in header
3. **Middleware intercepts** → Checks if token is valid
4. **If valid** → Adds userId to req, calls next()
5. **If invalid** → Sends error, doesn't call next()
6. **Route handler** → Can access req.userId

## 🎯 Using Middleware in Routes

### Protect a Single Route

```javascript
const authMiddleware = require('../middleware/auth');

// Anyone can access this
router.get('/public', (req, res) => {
  res.json({ message: "Public data" });
});

// Only logged-in users can access this
router.get('/profile', authMiddleware, (req, res) => {
  // req.userId is available here!
  res.json({ message: "Private data", userId: req.userId });
});
```

### Protect Multiple Routes

```javascript
// Protect all routes below this line
router.use(authMiddleware);

router.get('/profile', (req, res) => {
  // Protected!
});

router.put('/profile', (req, res) => {
  // Protected!
});

router.post('/avatar', (req, res) => {
  // Protected!
});
```

## 🎨 Creating Custom Middleware

### Example 1: Logger Middleware

```javascript
const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
};

app.use(logger);
```

### Example 2: Request Validator

```javascript
const validateRegister = (req, res, next) => {
  const { email, password, name } = req.body;
  
  // Check if all fields exist
  if (!email || !password || !name) {
    return res.status(400).json({ error: "All fields required" });
  }
  
  // Check email format
  if (!email.includes('@')) {
    return res.status(400).json({ error: "Invalid email" });
  }
  
  // Check password length
  if (password.length < 6) {
    return res.status(400).json({ error: "Password too short" });
  }
  
  // All good!
  next();
};

router.post('/register', validateRegister, registerController);
```

### Example 3: Error Handler Middleware

```javascript
// This goes at the END of all routes
app.use((err, req, res, next) => {
  console.error("💥 Error:", err.message);
  
  res.status(err.status || 500).json({
    error: err.message || "Something went wrong!"
  });
});
```

## 🧪 Try It Yourself!

### Experiment 1: Simple Logger

Create `middleware/logger.js`:

```javascript
const logger = (req, res, next) => {
  console.log("━━━━━━━━━━━━━━━━━━━━━━");
  console.log("📨 Method:", req.method);
  console.log("🔗 URL:", req.url);
  console.log("⏰ Time:", new Date().toLocaleTimeString());
  console.log("━━━━━━━━━━━━━━━━━━━━━━");
  next();
};

module.exports = logger;
```

Use it in `server.js`:

```javascript
const logger = require('./middleware/logger');
app.use(logger);
```

Now every request will be logged!

### Experiment 2: Fake Authentication

Create a simple auth middleware:

```javascript
const fakeAuth = (req, res, next) => {
  const password = req.header('password');
  
  if (password === 'secret123') {
    console.log("✅ Access granted!");
    next();
  } else {
    console.log("❌ Access denied!");
    res.status(401).json({ error: "Wrong password!" });
  }
};
```

Test it:
- Without header → Error
- With header `password: secret123` → Success

### Experiment 3: Request Timer

```javascript
const timer = (req, res, next) => {
  const start = Date.now();
  
  // When response is finished
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`⏱️ Request took ${duration}ms`);
  });
  
  next();
};
```

## 🎓 Key Takeaways

1. **Middleware = Functions that run before route handlers**
2. **Always call next()** - Unless you're sending a response
3. **Order matters** - Middleware runs in the order you define it
4. **req and res are shared** - Changes in middleware affect route handlers
5. **Use middleware to avoid repetition** - DRY (Don't Repeat Yourself)

## 🔜 What's Next?

Now you know how to intercept and process requests. But where does the data go? How do we structure it?

Time to learn about **MongoDB and Models**! Open `Understanding-MongoDB-Models.md` next! 🚀

## 💡 Quick Reference

```javascript
// Basic middleware
const myMiddleware = (req, res, next) => {
  // Do something
  next(); // Don't forget this!
};

// Use for all routes
app.use(myMiddleware);

// Use for specific route
router.get('/path', myMiddleware, handler);

// Use for multiple routes
router.use(myMiddleware);

// Error handling middleware
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});
```

Happy middleware-ing! 🎉
