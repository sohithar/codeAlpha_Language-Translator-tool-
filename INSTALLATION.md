# 📦 Installation & Setup Guide

## System Requirements

### Minimum Requirements
- **Operating System**: Windows, macOS, or Linux
- **Node.js**: Version 14.0.0 or higher
- **npm**: Version 6.0.0 or higher (comes with Node.js)
- **Browser**: Chrome, Firefox, Safari, or Edge (latest versions)
- **Internet**: Required for LibreTranslate API

### Check System Requirements

#### Check Node.js Version
```bash
node --version
# Should show: v14.0.0 or higher
```

#### Check npm Version
```bash
npm --version
# Should show: 6.0.0 or higher
```

#### Download Node.js
If not installed: https://nodejs.org/
- Download LTS (Long Term Support) version
- Installation is straightforward

---

## Complete Installation Steps

### Step 1: Navigate to Project Directory

**Windows Command Prompt/PowerShell:**
```bash
cd "C:\Users\DELL\Desktop\sriku  task 2 codealpha\translator-app"
```

**macOS/Linux Terminal:**
```bash
cd ~/Desktop/sriku\ task\ 2\ codealpha/translator-app
```

### Step 2: Install Backend Dependencies

**In the translator-app directory:**
```bash
cd backend
npm install
```

**Expected Output:**
```
added XX packages in Xs
```

**What gets installed:**
- `express`: Web framework (4.18.2)
- `cors`: Cross-Origin Resource Sharing support
- `axios`: HTTP client for API calls
- `dotenv`: Environment variable management

**Verify Installation:**
```bash
npm list
# Shows installed packages
```

### Step 3: Verify .env File

The `.env` file is already configured with:
```
PORT=5000
LIBRE_TRANSLATE_API=https://api.libretranslate.de/translate
```

**To edit (if needed):**
1. Open `backend/.env` in text editor
2. Change PORT if needed (default: 5000)
3. Save file
4. Backend will use new settings on restart

### Step 4: Start Backend Server

**In backend directory:**
```bash
npm start
```

**Expected Output:**
```
✅ Server is running on http://localhost:5000
📝 Translate endpoint: POST http://localhost:5000/translate
💚 Health check: GET http://localhost:5000/health
```

**If you see this, backend is ready!**

### Step 5: Verify Backend is Working

**Open new browser tab:**
```
http://localhost:5000/health
```

**Expected Response:**
```json
{
  "status": "Server is running",
  "timestamp": "2024-01-15T..."
}
```

**Keep backend terminal open!** You need it running for the app to work.

---

## Frontend Setup Options

Choose ONE of these options (they all work the same):

### Option A: VS Code Live Server (Recommended - Easiest)

**Prerequisites:**
- VS Code installed
- Live Server extension (by Ritwick Dey)

**Steps:**
1. Open VS Code
2. Open folder: `translator-app/frontend`
3. Install Live Server extension (search in Extensions)
4. Right-click on `index.html`
5. Select "Open with Live Server"
6. Browser opens automatically at `http://localhost:5500`
7. Done! Start translating

**Advantages:**
- One-click setup
- Auto-refresh on file changes
- No command line needed

---

### Option B: Python Built-in Server

**Prerequisites:**
- Python installed (usually pre-installed)

**Steps:**
```bash
# Navigate to frontend directory
cd translator-app/frontend

# Python 3 (recommended)
python -m http.server 8000

# OR Python 2 (older systems)
python -m SimpleHTTPServer 8000
```

**Expected Output:**
```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/)
```

**Then:**
1. Open browser
2. Go to: `http://localhost:8000`
3. You're ready to translate!

**Check Python Version:**
```bash
python --version
```

---

### Option C: Node.js http-server

**Prerequisites:**
- Node.js and npm installed

**Steps:**
```bash
# Install globally (one time)
npm install -g http-server

# Navigate to frontend
cd translator-app/frontend

# Start server
http-server .
```

**Expected Output:**
```
Hit CTRL-C to stop the server
...
HTTP server is running...
```

**Then:**
1. Open browser
2. Go to: `http://localhost:8080`
3. Start translating!

---

### Option D: Direct File Opening (Not Recommended)

**Steps:**
1. Navigate to `translator-app/frontend`
2. Double-click `index.html`
3. Browser opens the file

**⚠️ Limitations:**
- Copy button may not work
- CORS issues may occur
- Some features may not work properly

**Better to use one of the server options above**

---

## Verification Checklist

After starting both backend and frontend:

### Backend Check
- [ ] Backend terminal shows "Server is running"
- [ ] http://localhost:5000/health returns JSON
- [ ] No error messages in terminal

### Frontend Check
- [ ] Browser shows Language Translator header
- [ ] Input and output textareas visible
- [ ] Language dropdowns have options
- [ ] Buttons are visible and clickable

### Functionality Check
1. [ ] Select "English" as source language
2. [ ] Select "Hindi" as target language
3. [ ] Type: "Hello, how are you?"
4. [ ] Click "Translate"
5. [ ] See Hindi translation appear
6. [ ] Click "Copy" - should show success message
7. [ ] Click "Clear" - all fields reset
8. [ ] Click "Speak" - should hear audio

**If all checks pass: ✅ Ready to use!**

---

## Troubleshooting Installation

### Problem: "npm: command not found"

**Solution:**
1. Node.js not installed or not in PATH
2. Download from: https://nodejs.org/
3. Install Node.js (choose LTS version)
4. Restart terminal/command prompt
5. Try `npm --version` again

### Problem: "Port 5000 already in use"

**Solution:**
1. Change PORT in `backend/.env`
   ```
   PORT=3000
   ```
2. Restart backend server
3. Backend now runs on http://localhost:3000

**Or kill the process using port 5000:**

**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
lsof -ti:5000 | xargs kill -9
```

### Problem: "Cannot find module 'express'"

**Solution:**
1. Make sure you're in `backend` directory
2. Run: `npm install`
3. Wait for installation to complete
4. Try running server again

### Problem: "Frontend page shows blank"

**Solution:**
1. Check browser console (F12 → Console)
2. Make sure backend is running
3. Refresh page (Ctrl+R or Cmd+R)
4. Try different browser
5. Clear browser cache

### Problem: "Translation doesn't work, shows error"

**Causes & Solutions:**
```
Scenario 1: "Cannot connect to server"
└─ Backend not running
└─ Solution: npm start in backend folder

Scenario 2: "CORS Error"
└─ Frontend on different port than expected
└─ Solution: Check browser console for actual error

Scenario 3: "No Internet Connection"
└─ LibreTranslate API unreachable
└─ Solution: Check your internet connection

Scenario 4: "Translation API error"
└─ LibreTranslate service temporarily down
└─ Solution: Try again in a few minutes
```

### Problem: "Copy button doesn't work"

**Solution:**
1. Check browser permissions (click lock icon in URL bar)
2. Allow "Clipboard" permission
3. Try again
4. Or use Ctrl+A then Ctrl+C as alternative

### Problem: "Speak button doesn't produce sound"

**Solutions:**
1. Check device volume is not muted 🔊
2. Try different browser (Chrome works best)
3. Check if browser has audio permission
4. Update browser to latest version

---

## Development Mode vs Production

### Development Mode (Current Setup)

**Pros:**
- Easy to test and debug
- Auto-reload with Live Server
- Clear error messages
- Full access to console

**Cons:**
- Slower than production
- No optimization

**How to use:**
- Currently how you're running it
- Perfect for testing and learning

### Production Mode (Future)

**Would require:**
- Building frontend (minify CSS/JS)
- Deploying backend to server
- Setting up HTTPS
- Environment configuration

**Not needed for this project in its current state**

---

## Running Multiple Times

### First Time
1. Install dependencies: `npm install` (in backend)
2. Start backend: `npm start`
3. Open frontend in browser
4. Use the app

### Subsequent Times
1. Open terminal in `translator-app/backend`
2. Run: `npm start`
3. Open `translator-app/frontend` with Live Server (or run server)
4. App is ready!

### Stopping the Application

**Backend Server:**
- Press `Ctrl+C` in the terminal
- Server stops gracefully

**Frontend Server:**
- Close browser tab (if Live Server)
- Or press `Ctrl+C` in terminal (if Python/http-server)

**Restart:**
- Same process as first time

---

## System-Wide Installation Tips

### Keep Node.js Updated
```bash
# Check version
node --version

# Update Node.js
# Visit: https://nodejs.org/
# Download latest LTS version
# Run installer
```

### Global npm Packages (Optional)
```bash
# Install useful tools globally
npm install -g nodemon      # Auto-restart on file changes
npm install -g http-server  # Simple HTTP server
npm install -g live-server  # Live reload server
```

### Project-Specific npm Scripts

Add to `backend/package.json` if needed:
```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js",
  "test": "node -e 'console.log(\"Tests\")'",
  "health": "curl http://localhost:5000/health"
}
```

---

## Environment Variables Explained

### What is .env?
- Configuration file for server settings
- Contains sensitive data (keep private in production)
- Loaded automatically by `dotenv` package

### Current .env File
```
PORT=5000
# Server port number

LIBRE_TRANSLATE_API=https://api.libretranslate.de/translate
# URL of translation API
```

### How to Modify
1. Open `backend/.env` in text editor
2. Change values if needed
3. Save file
4. Restart server for changes to take effect

### Common Modifications
```
# Use different port
PORT=3000

# Use self-hosted LibreTranslate
LIBRE_TRANSLATE_API=https://your-domain.com/translate

# Add debugging
DEBUG=true
```

---

## Installation Summary

```
Step 1: npm install (backend dependencies)
         ↓
Step 2: npm start (start backend server)
         ↓
Step 3: Open frontend with server/Live Server
         ↓
Step 4: Use the app!
```

**Expected Time:** 5-10 minutes for first-time setup

---

## Getting Help

### Documentation Files
- `README.md`: Full documentation
- `QUICK_START.md`: Quick startup guide
- `FEATURE_GUIDE.md`: Feature explanations
- `TECHNICAL_DOCS.md`: Technical details

### Useful Tools
- Browser DevTools: F12 (check Console for errors)
- Terminal: Shows server status and errors
- Activity Monitor (macOS) / Task Manager (Windows): Check running processes

### Common Error Messages
| Message | Meaning | Fix |
|---------|---------|-----|
| "Cannot find module" | Dependency not installed | npm install |
| "Port X already in use" | Port is occupied | Change PORT in .env |
| "EADDRINUSE" | Address already in use | Change PORT or kill process |
| "CORS error" | Backend not running | npm start in backend |
| "Cannot reach server" | Backend not running | npm start in backend |

---

**Installation Complete!** 🎉

You're ready to start translating. Visit the frontend URL and enjoy!

For issues, check the Troubleshooting section or refer to other documentation files.

**Questions?** Check the documentation files or review the code comments.

---

**Last Updated:** 2024
**Version:** 1.0
**Status:** Ready for Production/Learning ✅
