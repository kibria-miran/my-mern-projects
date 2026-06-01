# 🎓 Quick Start Guide

Welcome! This guide will get you up and running in minutes.

## 📋 Prerequisites

Before starting, make sure you have:

1. **Node.js** (v14 or higher)
   - Check: `node --version`
   - Download: https://nodejs.org/

2. **MongoDB** (Community Edition)
   - Check: `mongod --version`
   - Download: https://www.mongodb.com/try/download/community
   - Start: `sudo systemctl start mongod`

3. **A code editor** (VS Code recommended)

## 🚀 Quick Setup (Automated)

Run the setup script:

```bash
cd my-mern-projects
./setup.sh
```

This will:
- Install all backend dependencies
- Create React app
- Install all frontend dependencies
- Copy all source files
- Configure Tailwind CSS

## 🔧 Manual Setup (If script doesn't work)

### Backend Setup

```bash
cd my-mern-projects/backend

# Install dependencies
npm install

# Start server
npm run dev
```

Server runs on: http://localhost:5000

### Frontend Setup

```bash
cd my-mern-projects

# Create React app (if not exists)
npx create-react-app frontend

cd frontend

# Install dependencies
npm install axios react-router-dom
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p

# Copy source files
cd ..
cp -r frontend-src/src/* frontend/src/

# Start React app
cd frontend
npm start
```

App opens at: http://localhost:3000

## 🎯 Testing the App

1. **Register a new account**
   - Go to http://localhost:3000
   - Click "Register"
   - Fill in the form
   - Submit

2. **Login**
   - Use your email and password
   - You'll be redirected to your profile

3. **Update Profile**
   - Click "Edit Profile"
   - Change your name, bio, or age
   - Click "Save Changes"

4. **Upload Avatar**
   - Click "Choose Image"
   - Select an image file
   - Click "Upload Avatar"

5. **Logout**
   - Click "Logout" button

## 📚 Learning Path

Now that everything works, start learning! Read these in order:

1. **START-HERE.md** - Overview and setup
2. **Understanding-Express-Routing.md** - How URLs work
3. **Understanding-Middleware.md** - Request processing
4. **Understanding-MongoDB-Models.md** - Database structure
5. **Understanding-Authentication.md** - Login & security
6. **Understanding-File-Upload.md** - Handling images
7. **Understanding-API-Flow.md** - Complete picture

## 🐛 Common Issues

### MongoDB not connecting?
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod

# Enable MongoDB to start on boot
sudo systemctl enable mongod
```

### Port 5000 already in use?
Change the port in `backend/.env`:
```
PORT=5001
```

### Port 3000 already in use?
React will ask if you want to use a different port. Say yes!

### CORS errors?
Make sure backend is running and CORS is enabled (it should be by default).

### Can't upload images?
Make sure the `backend/uploads/avatars/` directory exists.

## 🎉 You're Ready!

Everything is set up! Start exploring the code and reading the documentation.

**Pro Tips:**
- Keep both backend and frontend running in separate terminals
- Use browser DevTools (F12) to see network requests
- Add `console.log()` everywhere to understand the flow
- Don't be afraid to break things - that's how you learn!

Happy coding! 🚀
