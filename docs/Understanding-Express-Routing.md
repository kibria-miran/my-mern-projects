# 🛣️ Understanding Express Routing

## 🤔 What is Routing?

Imagine you're at a restaurant:
- You ask for a menu → Waiter brings you a menu
- You order food → Waiter takes it to the kitchen
- You ask for the bill → Waiter brings the bill

**Routing is exactly like that waiter!** It listens to requests and decides what to do.

In web apps:
- User visits `/login` → Show login page
- User posts to `/register` → Create new account
- User visits `/profile` → Show their profile

## 🎯 The Basics

### What is Express?

Express is a framework for Node.js that makes building web servers super easy. Without Express, you'd write a LOT more code!

### HTTP Methods (Verbs)

Think of these as different types of requests:

- **GET** - "Hey, give me some data" (like reading a book)
- **POST** - "Hey, here's new data, save it" (like writing in a notebook)
- **PUT** - "Hey, update this data" (like erasing and rewriting)
- **DELETE** - "Hey, remove this data" (like tearing out a page)

## 🏗️ How Routes Work in Our App

### Basic Route Structure

```javascript
app.METHOD(PATH, HANDLER)
```

- **app** - Your Express application
- **METHOD** - GET, POST, PUT, DELETE
- **PATH** - The URL (like `/login`)
- **HANDLER** - Function that runs when someone visits that URL

### Real Example from Our App

```javascript
// When someone visits /api/auth/login with POST
app.post('/api/auth/login', (req, res) => {
  // req = request (what user sent)
  // res = response (what we send back)
  
  console.log("Someone is trying to login!");
  
  // Do login stuff...
  res.json({ message: "Login successful!" });
});
```

## 🗂️ Organizing Routes (Router)

Instead of putting all routes in one file (messy!), we organize them:

```
routes/
├── authRoutes.js    → All login/register stuff
├── userRoutes.js    → All profile stuff
```

### Example: authRoutes.js

```javascript
const express = require('express');
const router = express.Router();

// Register route
router.post('/register', (req, res) => {
  console.log("📝 New user registering!");
  // Registration logic here
});

// Login route
router.post('/login', (req, res) => {
  console.log("🔐 User trying to login!");
  // Login logic here
});

module.exports = router;
```

### Using the Router in server.js

```javascript
const authRoutes = require('./routes/authRoutes');

// All routes in authRoutes will start with /api/auth
app.use('/api/auth', authRoutes);

// So /register becomes /api/auth/register
// And /login becomes /api/auth/login
```

## 🎮 Request and Response Objects

### The Request Object (req)

This contains everything the user sent:

```javascript
router.post('/login', (req, res) => {
  // Data sent in the body (like email, password)
  console.log(req.body);
  
  // URL parameters (like /users/123, where 123 is the id)
  console.log(req.params);
  
  // Query strings (like /search?name=john)
  console.log(req.query);
  
  // Headers (like authentication tokens)
  console.log(req.headers);
});
```

### The Response Object (res)

This is how you send data back:

```javascript
// Send JSON data (most common in APIs)
res.json({ message: "Success!", data: user });

// Send just text
res.send("Hello!");

// Send status code
res.status(404).json({ error: "Not found" });

// Redirect to another page
res.redirect('/login');
```

## 🔗 Route Parameters

Sometimes you need dynamic URLs:

```javascript
// Get a specific user by ID
router.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  console.log(`Getting user with ID: ${userId}`);
  
  // If URL is /users/123, userId will be "123"
});

// Multiple parameters
router.get('/posts/:postId/comments/:commentId', (req, res) => {
  console.log(req.params.postId);    // First parameter
  console.log(req.params.commentId); // Second parameter
});
```

## 🎯 Our App's Route Structure

```
/api/auth/register    → POST   → Create new user
/api/auth/login       → POST   → Login user
/api/users/profile    → GET    → Get user profile
/api/users/profile    → PUT    → Update user profile
/api/users/avatar     → POST   → Upload profile picture
```

## 🧪 Try It Yourself!

### Experiment 1: Add a Test Route

In `backend/routes/authRoutes.js`, add:

```javascript
router.get('/test', (req, res) => {
  res.json({ 
    message: "🎉 Your first route works!",
    timestamp: new Date()
  });
});
```

Visit: http://localhost:5000/api/auth/test

### Experiment 2: Route with Parameters

Add this route:

```javascript
router.get('/hello/:name', (req, res) => {
  const name = req.params.name;
  res.json({ message: `Hello, ${name}! 👋` });
});
```

Visit: http://localhost:5000/api/auth/hello/YourName

### Experiment 3: Log Everything

Add this to any route:

```javascript
router.post('/login', (req, res) => {
  console.log("📨 Request Body:", req.body);
  console.log("🔍 Request Headers:", req.headers);
  console.log("⏰ Request Time:", new Date());
  
  // Your login logic...
});
```

## 🎓 Key Takeaways

1. **Routes map URLs to functions** - Like a phone directory
2. **HTTP methods matter** - GET for reading, POST for creating, etc.
3. **req has what user sent** - Body, params, headers
4. **res is how you respond** - JSON, status codes, redirects
5. **Organize routes in separate files** - Keeps code clean

## 🔜 What's Next?

Now you understand how requests reach your code. But what if you want to check something BEFORE the route handler runs? Like "Is this user logged in?"

That's where **Middleware** comes in! Open `Understanding-Middleware.md` next! 🚀

## 💡 Quick Reference

```javascript
// Basic route
app.get('/path', (req, res) => { });

// Route with parameter
app.get('/users/:id', (req, res) => {
  const id = req.params.id;
});

// Send JSON response
res.json({ key: "value" });

// Send error
res.status(400).json({ error: "Bad request" });

// Access request data
req.body      // POST data
req.params    // URL parameters
req.query     // Query strings
req.headers   // Headers
```

Happy routing! 🎉
