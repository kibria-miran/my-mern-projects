# 🚀 MERN User Management System - Your Learning Journey!

Welcome to your MERN stack learning project! This is a fun, hands-on way to understand how Node.js works in a real application.

## 🎯 What You'll Learn

This project focuses on **Node.js** concepts through a User Management System where users can:
- 📝 Register a new account
- 🔐 Login securely with JWT tokens
- 👤 View their profile
- ✏️ Edit their profile information
- 📸 Upload/change profile picture
- 🚪 Logout

## 📚 Learning Documentation

We've created separate guides for each major concept. Read them in this order:

1. **START-HERE.md** - Project overview and setup
2. **Understanding-Express-Routing.md** - How URLs map to functions
3. **Understanding-Middleware.md** - The "checkpoints" of your app
4. **Understanding-MongoDB-Models.md** - How data is structured
5. **Understanding-Authentication.md** - How login/security works
6. **Understanding-File-Upload.md** - How to handle images
7. **Understanding-API-Flow.md** - How frontend talks to backend

## 🏗️ Project Structure

```
my-mern-projects/
├── backend/                 # Node.js + Express server
│   ├── config/             # Database & environment config
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API endpoints
│   ├── middleware/         # Authentication & validation
│   ├── controllers/        # Business logic
│   ├── uploads/            # User uploaded files
│   └── server.js           # Entry point
│
├── frontend/               # React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Main pages
│   │   ├── services/      # API calls
│   │   └── context/       # Global state
│   └── public/
│
└── docs/                   # All learning materials
```

## 🛠️ Tech Stack

**Backend:**
- Node.js - JavaScript runtime
- Express.js - Web framework
- MongoDB - Database
- Mongoose - MongoDB object modeling
- JWT - Authentication tokens
- Multer - File upload handling
- bcrypt - Password encryption

**Frontend:**
- React - UI library
- Tailwind CSS - Styling
- Axios - HTTP requests
- React Router - Navigation

## 🚀 Quick Start

1. **Install MongoDB** (if not installed)
2. **Setup Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. **Setup Frontend:**
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Start Learning!** Open the docs folder and read through each guide.

## 🎓 Learning Tips

- Don't rush! Take time to understand each concept
- Experiment by changing code and seeing what happens
- Use console.log() everywhere to see what's happening
- Read the comments in the code
- Break things! That's how you learn

## 🐛 Troubleshooting

If something doesn't work:
1. Check if MongoDB is running
2. Check if both backend and frontend are running
3. Check the console for error messages
4. Read the error message carefully - it usually tells you what's wrong!

---

**Ready to start?** Open `START-HERE.md` in the docs folder! 🎉
