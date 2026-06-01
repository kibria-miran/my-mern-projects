# Backend - User Management System

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Make Sure MongoDB is Running
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# If not running, start it
sudo systemctl start mongod
```

### 3. Start the Server
```bash
# Development mode (auto-restart on changes)
npm run dev

# Production mode
npm start
```

Server will run on: http://localhost:5000

## 📁 Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── models/
│   └── User.js              # User schema
├── controllers/
│   ├── authController.js    # Register & login logic
│   └── userController.js    # Profile operations
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   └── userRoutes.js        # User endpoints
├── middleware/
│   ├── auth.js              # JWT authentication
│   └── upload.js            # File upload handling
├── uploads/
│   └── avatars/             # Uploaded profile pictures
├── .env                     # Environment variables
├── server.js                # Main entry point
└── package.json
```

## 🔌 API Endpoints

### Authentication (Public)

**Register**
```
POST /api/auth/register
Body: { name, email, password }
Response: { token, user }
```

**Login**
```
POST /api/auth/login
Body: { email, password }
Response: { token, user }
```

### User Profile (Protected - Requires Token)

**Get Profile**
```
GET /api/users/profile
Headers: { Authorization: "Bearer <token>" }
Response: { user }
```

**Update Profile**
```
PUT /api/users/profile
Headers: { Authorization: "Bearer <token>" }
Body: { name?, bio?, age? }
Response: { message, user }
```

**Upload Avatar**
```
POST /api/users/avatar
Headers: { Authorization: "Bearer <token>" }
Body: FormData with 'avatar' field
Response: { message, avatar }
```

## 🧪 Testing with curl

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Profile (replace TOKEN with actual token)
```bash
curl http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer TOKEN"
```

### Update Profile
```bash
curl -X PUT http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"John Smith","bio":"I love coding!"}'
```

## 🔧 Environment Variables

Copy `.env.example` to `.env` and configure:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/user-management-app
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
```

## 📝 Notes

- All user routes require authentication (JWT token)
- Passwords are hashed using bcrypt
- File uploads limited to 5MB
- Only image files allowed for avatars
- Old avatars are automatically deleted when uploading new ones

## 🐛 Troubleshooting

**MongoDB connection error?**
- Make sure MongoDB is installed and running
- Check MONGODB_URI in .env file

**Port already in use?**
- Change PORT in .env file
- Or kill the process using port 5000

**Token errors?**
- Make sure you're sending the token in Authorization header
- Format: "Bearer <token>"
- Check if token is expired (default: 7 days)
