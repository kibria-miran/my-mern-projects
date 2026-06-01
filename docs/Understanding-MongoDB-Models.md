# 🗄️ Understanding MongoDB & Models

## 🤔 What is MongoDB?

Think of MongoDB as a **smart filing cabinet**:

- **Traditional Database (SQL)** = Spreadsheet with strict rows and columns
- **MongoDB (NoSQL)** = Flexible folders where you can store different types of documents

### Why MongoDB for MERN?

1. **Speaks JavaScript** - Stores data as JSON-like documents
2. **Flexible** - Easy to change structure as you learn
3. **Popular** - Tons of tutorials and help available
4. **Works great with Node.js** - They're best friends!

## 📚 Key Concepts

### Collections & Documents

```
Database: user-management-app
  └── Collection: users (like a folder)
      ├── Document: { name: "Alice", email: "alice@email.com" }
      ├── Document: { name: "Bob", email: "bob@email.com" }
      └── Document: { name: "Charlie", email: "charlie@email.com" }
```

- **Database** = The whole filing cabinet
- **Collection** = A folder (like "users", "posts", "products")
- **Document** = A single record (like one user)

### JSON-like Structure

MongoDB stores data like JavaScript objects:

```javascript
{
  _id: "507f1f77bcf86cd799439011",  // Auto-generated unique ID
  name: "John Doe",
  email: "john@email.com",
  age: 25,
  hobbies: ["coding", "gaming"],
  address: {
    city: "New York",
    country: "USA"
  },
  createdAt: "2024-01-15T10:30:00Z"
}
```

## 🎯 What is Mongoose?

**Mongoose** is like a **translator** between Node.js and MongoDB.

Without Mongoose:
```javascript
// 😫 Complex and error-prone
db.collection('users').insertOne({ name: "John" }, (err, result) => {
  if (err) throw err;
  // Handle result...
});
```

With Mongoose:
```javascript
// 😎 Simple and clean
const user = new User({ name: "John" });
await user.save();
```

### What Mongoose Gives Us

1. **Schemas** - Define structure of documents
2. **Models** - Create, read, update, delete documents
3. **Validation** - Ensure data is correct before saving
4. **Middleware** - Run code before/after database operations
5. **Relationships** - Connect different collections

## 🏗️ Creating a Schema

A **Schema** is like a blueprint for your documents.

### Our User Schema

```javascript
// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  // Field name: { options }
  
  name: {
    type: String,           // Data type
    required: true,         // Must provide this
    trim: true              // Remove extra spaces
  },
  
  email: {
    type: String,
    required: true,
    unique: true,           // No duplicate emails
    lowercase: true,        // Convert to lowercase
    trim: true
  },
  
  password: {
    type: String,
    required: true,
    minlength: 6            // At least 6 characters
  },
  
  avatar: {
    type: String,           // File path
    default: 'default.jpg'  // Default value if not provided
  },
  
  bio: {
    type: String,
    maxlength: 500,         // Max 500 characters
    default: ''
  },
  
  age: {
    type: Number,
    min: 13,                // Minimum age
    max: 120
  }
  
}, {
  timestamps: true          // Auto-add createdAt and updatedAt
});

// Create model from schema
const User = mongoose.model('User', userSchema);

module.exports = User;
```

### Schema Types

```javascript
String      // Text
Number      // Numbers (integer or decimal)
Date        // Dates and times
Boolean     // true or false
Array       // Lists of items
Object      // Nested objects
ObjectId    // Reference to another document
```

## 🎮 Using Models (CRUD Operations)

### C - Create (Add new document)

```javascript
const User = require('./models/User');

// Method 1: Create and save
const newUser = new User({
  name: "Alice",
  email: "alice@email.com",
  password: "hashedPassword123"
});

await newUser.save();
console.log("✅ User created:", newUser);

// Method 2: Create directly
const user = await User.create({
  name: "Bob",
  email: "bob@email.com",
  password: "hashedPassword456"
});
```

### R - Read (Find documents)

```javascript
// Find all users
const allUsers = await User.find();
console.log("👥 All users:", allUsers);

// Find one user by email
const user = await User.findOne({ email: "alice@email.com" });
console.log("👤 Found user:", user);

// Find by ID
const userById = await User.findById("507f1f77bcf86cd799439011");

// Find with conditions
const adults = await User.find({ age: { $gte: 18 } }); // age >= 18
const youngUsers = await User.find({ age: { $lt: 30 } }); // age < 30

// Find and select specific fields
const names = await User.find().select('name email'); // Only get name and email

// Find with limit and sort
const recentUsers = await User.find()
  .sort({ createdAt: -1 })  // Sort by newest first
  .limit(10);                // Only get 10 users
```

### U - Update (Modify documents)

```javascript
// Find and update one
const updated = await User.findOneAndUpdate(
  { email: "alice@email.com" },     // Find this user
  { name: "Alice Smith" },           // Update with this
  { new: true }                      // Return updated document
);

// Update by ID
const user = await User.findByIdAndUpdate(
  "507f1f77bcf86cd799439011",
  { bio: "I love coding!" },
  { new: true }
);

// Update multiple documents
await User.updateMany(
  { age: { $lt: 18 } },              // Find all users under 18
  { status: "minor" }                // Update their status
);
```

### D - Delete (Remove documents)

```javascript
// Delete one
await User.findOneAndDelete({ email: "alice@email.com" });

// Delete by ID
await User.findByIdAndDelete("507f1f77bcf86cd799439011");

// Delete multiple
await User.deleteMany({ status: "inactive" });
```

## 🔍 Query Operators

MongoDB has special operators for complex queries:

```javascript
// Comparison
{ age: { $eq: 25 } }      // Equal to 25
{ age: { $ne: 25 } }      // Not equal to 25
{ age: { $gt: 25 } }      // Greater than 25
{ age: { $gte: 25 } }     // Greater than or equal to 25
{ age: { $lt: 25 } }      // Less than 25
{ age: { $lte: 25 } }     // Less than or equal to 25
{ age: { $in: [20, 25, 30] } }  // Age is 20, 25, or 30

// Logical
{ $and: [{ age: { $gte: 18 } }, { age: { $lte: 65 } }] }  // Age between 18 and 65
{ $or: [{ name: "Alice" }, { name: "Bob" }] }              // Name is Alice OR Bob
{ $not: { age: { $lt: 18 } } }                             // NOT under 18

// String
{ name: { $regex: /john/i } }  // Name contains "john" (case-insensitive)
```

## 🎨 Schema Methods & Virtuals

### Instance Methods (For single documents)

```javascript
// Add custom method to schema
userSchema.methods.getPublicProfile = function() {
  return {
    name: this.name,
    email: this.email,
    avatar: this.avatar,
    // Don't include password!
  };
};

// Use it
const user = await User.findById(userId);
const publicProfile = user.getPublicProfile();
```

### Static Methods (For the model itself)

```javascript
// Add static method
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email: email.toLowerCase() });
};

// Use it
const user = await User.findByEmail("ALICE@EMAIL.COM");
```

### Virtual Properties (Computed fields)

```javascript
// Add virtual field
userSchema.virtual('fullInfo').get(function() {
  return `${this.name} (${this.email})`;
});

// Use it
const user = await User.findById(userId);
console.log(user.fullInfo); // "Alice (alice@email.com)"
```

## 🛡️ Validation

Mongoose validates data before saving:

```javascript
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    validate: {
      validator: function(v) {
        return /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(v);
      },
      message: 'Please enter a valid email'
    }
  },
  
  age: {
    type: Number,
    min: [13, 'Must be at least 13 years old'],
    max: [120, 'Age seems invalid']
  }
});

// If validation fails
try {
  const user = new User({ email: "invalid-email" });
  await user.save();
} catch (error) {
  console.log("❌ Validation error:", error.message);
}
```

## 🧪 Try It Yourself!

### Experiment 1: Create Test Users

Create a file `backend/testDatabase.js`:

```javascript
const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/user-management-app');

async function createTestUsers() {
  try {
    // Create multiple users
    const users = await User.create([
      { name: "Alice", email: "alice@test.com", password: "pass123" },
      { name: "Bob", email: "bob@test.com", password: "pass123" },
      { name: "Charlie", email: "charlie@test.com", password: "pass123" }
    ]);
    
    console.log("✅ Created users:", users);
    
    // Find all users
    const allUsers = await User.find();
    console.log("👥 Total users:", allUsers.length);
    
    mongoose.connection.close();
  } catch (error) {
    console.log("❌ Error:", error.message);
  }
}

createTestUsers();
```

Run: `node backend/testDatabase.js`

### Experiment 2: Query Practice

```javascript
// Find users whose name starts with 'A'
const aUsers = await User.find({ name: /^A/i });

// Find users created in the last 24 hours
const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
const recentUsers = await User.find({ createdAt: { $gte: yesterday } });

// Count users
const userCount = await User.countDocuments();
console.log("Total users:", userCount);
```

### Experiment 3: Update Practice

```javascript
// Update user's bio
const user = await User.findOne({ email: "alice@test.com" });
user.bio = "I'm learning MERN stack!";
await user.save();

// Or use findOneAndUpdate
await User.findOneAndUpdate(
  { email: "bob@test.com" },
  { bio: "Node.js is awesome!" },
  { new: true }
);
```

## 🎓 Key Takeaways

1. **MongoDB stores JSON-like documents** - Flexible and JavaScript-friendly
2. **Mongoose provides structure** - Schemas, models, validation
3. **CRUD operations are simple** - create, find, update, delete
4. **Schemas define your data** - Types, validation, defaults
5. **Models are your interface** - Use them to interact with database

## 🔜 What's Next?

Now you know how to store and retrieve data. But how do we keep user accounts secure? How does login work?

Time to learn about **Authentication**! Open `Understanding-Authentication.md` next! 🚀

## 💡 Quick Reference

```javascript
// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/dbname');

// Define schema
const schema = new mongoose.Schema({ field: Type });

// Create model
const Model = mongoose.model('ModelName', schema);

// CRUD operations
await Model.create({ data });           // Create
await Model.find({ query });            // Read all
await Model.findOne({ query });         // Read one
await Model.findById(id);               // Read by ID
await Model.findByIdAndUpdate(id, data); // Update
await Model.findByIdAndDelete(id);      // Delete
```

Happy data modeling! 🎉
