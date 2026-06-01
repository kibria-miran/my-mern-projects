# Frontend Setup Guide

## 🚀 Creating the React App

Since we can't run `create-react-app` in this environment, follow these steps:

### Step 1: Create React App

```bash
cd /home/kibria/my-mern-projects

# Create React app
npx create-react-app frontend

cd frontend
```

### Step 2: Install Dependencies

```bash
npm install axios react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Step 3: Configure Tailwind CSS

Replace `tailwind.config.js` content with:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Replace `src/index.css` content with:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Step 4: Copy Frontend Files

I've created all the necessary React components and files in the `frontend-src/` directory.

Copy them to your React app:

```bash
# From the my-mern-projects directory
cp -r frontend-src/src/* frontend/src/
```

### Step 5: Start the App

```bash
cd frontend
npm start
```

The app will open at http://localhost:3000

## 📁 What's Included

- **Authentication**: Login and Register pages
- **Profile**: View and edit profile
- **Avatar Upload**: Upload profile pictures
- **Protected Routes**: Automatic redirect if not logged in
- **Context API**: Global state management
- **Tailwind CSS**: Beautiful, responsive design

## 🎯 Features

- ✅ User registration
- ✅ User login
- ✅ View profile
- ✅ Edit profile (name, bio, age)
- ✅ Upload/change avatar
- ✅ Logout
- ✅ Protected routes
- ✅ Token management
- ✅ Error handling
- ✅ Loading states

## 🔧 Configuration

The API URL is set in `src/services/api.js`:

```javascript
const API_URL = 'http://localhost:5000/api';
```

Change this if your backend runs on a different port.

## 📚 Learn More

Read the documentation files in the `docs/` folder to understand how everything works!
