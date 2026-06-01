# 📸 Understanding File Upload

## 🤔 What is File Upload?

**File Upload** = Letting users send files (images, documents) from their computer to your server

Examples:
- 📸 Profile picture on social media
- 📄 Resume on job site
- 🎵 Music on streaming platform

In our app: Users can upload profile pictures (avatars)!

## 🎯 How File Upload Works

### The Journey of a File

```
1. User selects file on their computer
   ↓
2. Frontend sends file to backend (as multipart/form-data)
   ↓
3. Backend receives file
   ↓
4. Multer middleware processes file
   ↓
5. File saved to uploads folder
   ↓
6. File path saved to database
   ↓
7. Frontend displays the image
```

## 🛠️ Multer - The File Handler

**Multer** is middleware for handling file uploads in Node.js.

Think of Multer as a **package delivery service**:
- Receives packages (files)
- Checks if they're valid
- Stores them in the right place
- Gives you a receipt (file info)

### Installing Multer

```bash
npm install multer
```

## 🏗️ Setting Up Multer

### Basic Configuration

```javascript
// middleware/upload.js
const multer = require('multer');
const path = require('path');

// Configure storage
const storage = multer.diskStorage({
  // Where to store files
  destination: function (req, file, cb) {
    cb(null, 'uploads/avatars/');  // Save in this folder
  },
  
  // What to name the file
  filename: function (req, file, cb) {
    // Create unique filename: userId-timestamp.jpg
    const uniqueName = `${req.userId}-${Date.now()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

// Create upload middleware
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024  // 5MB max
  },
  fileFilter: function (req, file, cb) {
    // Only allow images
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

module.exports = upload;
```

### Understanding the Configuration

**1. Storage (Where and how to save)**

```javascript
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // cb = callback
    // cb(error, destination)
    cb(null, 'uploads/avatars/');
  },
  
  filename: (req, file, cb) => {
    // file.originalname = "photo.jpg"
    // Create: "userId-1234567890.jpg"
    cb(null, `${req.userId}-${Date.now()}${path.extname(file.originalname)}`);
  }
});
```

**2. Limits (File size restrictions)**

```javascript
limits: {
  fileSize: 5 * 1024 * 1024,  // 5MB in bytes
  files: 1                     // Only 1 file at a time
}
```

**3. File Filter (What types allowed)**

```javascript
fileFilter: (req, file, cb) => {
  // file.mimetype = "image/jpeg"
  // file.originalname = "photo.jpg"
  
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);   // Accept file
  } else {
    cb(new Error('Not an image!'), false);  // Reject file
  }
}
```

## 🎮 Using Multer in Routes

### Single File Upload

```javascript
// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');
const User = require('../models/User');

// Upload avatar
router.post('/avatar', 
  authMiddleware,              // Check if user is logged in
  upload.single('avatar'),     // Process file (field name: 'avatar')
  async (req, res) => {
    try {
      // req.file contains file info
      console.log("📁 File uploaded:", req.file);
      
      // Update user's avatar in database
      const user = await User.findByIdAndUpdate(
        req.userId,
        { avatar: req.file.path },  // Save file path
        { new: true }
      );
      
      res.json({
        message: "Avatar uploaded successfully",
        avatar: user.avatar
      });
      
    } catch (error) {
      res.status(500).json({ error: "Upload failed" });
    }
  }
);

module.exports = router;
```

### What's in req.file?

```javascript
{
  fieldname: 'avatar',                    // Field name from form
  originalname: 'my-photo.jpg',           // Original filename
  encoding: '7bit',                       // Encoding type
  mimetype: 'image/jpeg',                 // File type
  destination: 'uploads/avatars/',        // Where it's saved
  filename: '12345-1234567890.jpg',       // New filename
  path: 'uploads/avatars/12345-1234567890.jpg',  // Full path
  size: 245678                            // Size in bytes
}
```

## 🎨 Frontend Integration

### HTML Form

```html
<form id="avatarForm">
  <input type="file" name="avatar" accept="image/*" />
  <button type="submit">Upload</button>
</form>
```

### JavaScript (Vanilla)

```javascript
const form = document.getElementById('avatarForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  // Create FormData object
  const formData = new FormData();
  const fileInput = document.querySelector('input[type="file"]');
  formData.append('avatar', fileInput.files[0]);
  
  // Get token
  const token = localStorage.getItem('token');
  
  try {
    const response = await fetch('http://localhost:5000/api/users/avatar', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
        // Don't set Content-Type! Browser sets it automatically with boundary
      },
      body: formData
    });
    
    const data = await response.json();
    console.log("✅ Upload success:", data);
    
  } catch (error) {
    console.error("❌ Upload failed:", error);
  }
});
```

### React Component

```javascript
import { useState } from 'react';
import axios from 'axios';

function AvatarUpload() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    
    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(selectedFile);
  };
  
  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('avatar', file);
    
    const token = localStorage.getItem('token');
    
    try {
      const response = await axios.post(
        'http://localhost:5000/api/users/avatar',
        formData,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      );
      
      console.log("✅ Uploaded:", response.data);
      
    } catch (error) {
      console.error("❌ Error:", error);
    }
  };
  
  return (
    <div>
      <input type="file" onChange={handleFileChange} accept="image/*" />
      {preview && <img src={preview} alt="Preview" width="200" />}
      <button onClick={handleUpload}>Upload Avatar</button>
    </div>
  );
}
```

## 🖼️ Serving Uploaded Files

### Make Uploads Folder Public

```javascript
// server.js
const express = require('express');
const path = require('path');
const app = express();

// Serve static files from uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Now files are accessible at:
// http://localhost:5000/uploads/avatars/12345-1234567890.jpg
```

### Display Image in Frontend

```javascript
// If user.avatar = "uploads/avatars/12345-1234567890.jpg"
const imageUrl = `http://localhost:5000/${user.avatar}`;

// In React
<img src={imageUrl} alt="Avatar" />

// In HTML
<img src="http://localhost:5000/uploads/avatars/12345-1234567890.jpg" alt="Avatar" />
```

## 🛡️ Security Best Practices

### 1. Validate File Type

```javascript
fileFilter: (req, file, cb) => {
  // Check MIME type
  const allowedMimes = ['image/jpeg', 'image/png', 'image/gif'];
  
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type'), false);
  }
}
```

### 2. Limit File Size

```javascript
limits: {
  fileSize: 5 * 1024 * 1024  // 5MB
}
```

### 3. Sanitize Filename

```javascript
filename: (req, file, cb) => {
  // Remove special characters
  const safeName = file.originalname.replace(/[^a-zA-Z0-9.]/g, '_');
  cb(null, `${Date.now()}-${safeName}`);
}
```

### 4. Store Outside Public Directory

```javascript
// Don't store in public folder directly
// Use a separate uploads folder
destination: 'uploads/avatars/'  // ✅ Good
// destination: 'public/images/'  // ❌ Less secure
```

### 5. Scan for Viruses (Advanced)

```javascript
// Use a package like 'clamscan'
const NodeClam = require('clamscan');

// Scan file after upload
const { isInfected } = await clamscan.scanFile(req.file.path);
if (isInfected) {
  fs.unlinkSync(req.file.path);  // Delete infected file
  return res.status(400).json({ error: 'File is infected' });
}
```

## 🧹 Deleting Old Files

When user uploads new avatar, delete the old one:

```javascript
const fs = require('fs');
const path = require('path');

router.post('/avatar', authMiddleware, upload.single('avatar'), async (req, res) => {
  try {
    // Get user's current avatar
    const user = await User.findById(req.userId);
    
    // Delete old avatar if exists
    if (user.avatar && user.avatar !== 'default.jpg') {
      const oldPath = path.join(__dirname, '..', user.avatar);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);  // Delete file
        console.log("🗑️ Deleted old avatar");
      }
    }
    
    // Save new avatar
    user.avatar = req.file.path;
    await user.save();
    
    res.json({ message: "Avatar updated", avatar: user.avatar });
    
  } catch (error) {
    res.status(500).json({ error: "Upload failed" });
  }
});
```

## 🧪 Try It Yourself!

### Experiment 1: Test File Upload

Create `backend/testUpload.js`:

```javascript
const express = require('express');
const multer = require('multer');
const app = express();

const upload = multer({ dest: 'uploads/' });

app.post('/upload', upload.single('file'), (req, res) => {
  console.log("📁 File info:", req.file);
  res.json({ message: "File uploaded!", file: req.file });
});

app.listen(3001, () => {
  console.log("Test server on port 3001");
});
```

Test with curl:
```bash
curl -X POST http://localhost:3001/upload \
  -F "file=@/path/to/your/image.jpg"
```

### Experiment 2: Multiple Files

```javascript
// Upload multiple files
router.post('/photos', upload.array('photos', 5), (req, res) => {
  // req.files is an array
  console.log("📁 Files:", req.files);
  res.json({ message: `${req.files.length} files uploaded` });
});
```

### Experiment 3: File Size Check

```javascript
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large! Max 5MB' });
    }
  }
  res.status(500).json({ error: error.message });
});
```

## 🎓 Key Takeaways

1. **Multer handles file uploads** - Middleware for processing files
2. **FormData in frontend** - Required for sending files
3. **Validate everything** - File type, size, name
4. **Store path in database** - Not the file itself
5. **Serve files statically** - Use express.static()
6. **Delete old files** - Prevent storage bloat

## 🔜 What's Next?

You now understand all the major Node.js concepts! Let's see how everything connects together.

Open `Understanding-API-Flow.md` to see the complete picture! 🚀

## 💡 Quick Reference

```javascript
// Setup Multer
const upload = multer({
  storage: multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Not an image'), false);
  }
});

// Use in route
router.post('/upload', upload.single('fieldname'), handler);

// Frontend
const formData = new FormData();
formData.append('fieldname', file);
axios.post('/upload', formData);

// Serve files
app.use('/uploads', express.static('uploads'));
```

Happy uploading! 🎉
