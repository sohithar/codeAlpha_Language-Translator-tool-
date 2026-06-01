# 🚀 Quick Start Guide

## Installation (5 minutes)

### Terminal 1: Start the Backend Server

```bash
cd translator-app/backend
npm install
npm start
```

Expected output:
```
✅ Server is running on http://localhost:5000
📝 Translate endpoint: POST http://localhost:5000/translate
💚 Health check: GET http://localhost:5000/health
```

### Terminal 2: Open the Frontend

#### Option A: Using VS Code Live Server (Easiest)
1. Open `translator-app/frontend/index.html` in VS Code
2. Right-click → "Open with Live Server"
3. Browser opens automatically

#### Option B: Using Python
```bash
cd translator-app/frontend
python -m http.server 8000
```
Then open: http://localhost:8000

#### Option C: Direct File Opening
Double-click `translator-app/frontend/index.html`

---

## ✅ Test It

1. Enter text: "Hello, how are you?"
2. Source Language: English
3. Target Language: Hindi
4. Click "Translate"
5. You should see Hindi translation appear!

---

## 🎯 Feature Checklist

- [ ] ✅ Translate works
- [ ] 📋 Copy button copies text
- [ ] 🔊 Speak button reads translation
- [ ] 🗑️ Clear button clears all fields
- [ ] ⇅ Swap button exchanges languages
- [ ] ⚠️ Error messages show for invalid inputs
- [ ] ⏳ Loading spinner appears during translation

---

## 🔗 URLs

- Backend: http://localhost:5000
- Frontend: http://localhost:8000 (or http://localhost:5500 if using Live Server)
- API Health Check: http://localhost:5000/health

---

## 📱 Responsive Design

Works perfectly on:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)

---

## ⚡ Keyboard Shortcuts

- **Ctrl/Cmd + Enter**: Translate
- **Ctrl/Cmd + Shift + C**: Clear all fields

---

## 🆘 If Something Doesn't Work

1. **Check backend is running**: Terminal should show "Server is running"
2. **Check browser console**: Press F12 → Console tab
3. **Check internet**: Translation uses external LibreTranslate API
4. **Restart**: Close and reopen everything
5. **Try different port**: Edit `.env` to use different PORT if 5000 is busy

---

## 📝 File Locations

- Backend Server: `translator-app/backend/server.js`
- Frontend HTML: `translator-app/frontend/index.html`
- Frontend CSS: `translator-app/frontend/style.css`
- Frontend JS: `translator-app/frontend/script.js`

---

Enjoy your translation tool! 🎉
