# 🛠️ Technical Documentation

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        BROWSER (Frontend)                   │
│  ┌──────────────┬──────────────┬──────────────────────────┐ │
│  │  index.html  │  style.css   │      script.js          │ │
│  │              │              │  (Fetch API, Events)    │ │
│  └──────────────┴──────────────┴──────────────────────────┘ │
│                          ↓ HTTP (Fetch)                      │
│                          ↓ JSON Data                          │
│                          ↓ POST /translate                    │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                   SERVER (Express Backend)                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  server.js (Express App)                            │   │
│  │  - CORS Middleware                                  │   │
│  │  - JSON Body Parser                                 │   │
│  │  - POST /translate (Request Handler)                │   │
│  │  - Input Validation                                 │   │
│  │  - Language Code Mapping                            │   │
│  │  - Error Handling                                   │   │
│  └──────────────────────────────────────────────────────┘   │
│                          ↓ HTTP (Axios)                      │
│                          ↓ JSON Request                       │
└─────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────┐
│              EXTERNAL API (LibreTranslate)                   │
│  URL: https://api.libretranslate.de/translate               │
│  - Receives: {q, source, target}                            │
│  - Returns: {translatedText}                                │
└─────────────────────────────────────────────────────────────┘
```

## Backend API Endpoints

### 1. POST /translate

**Purpose**: Translate text from source to target language

**Endpoint**: `POST http://localhost:5000/translate`

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "text": "Your text to translate",
  "sourceLang": "English",
  "targetLang": "Hindi"
}
```

**Success Response (200)**:
```json
{
  "success": true,
  "translatedText": "आपका अनुवाद करने के लिए पाठ",
  "sourceLang": "English",
  "targetLang": "Hindi"
}
```

**Error Response (400)**:
```json
{
  "success": false,
  "error": "Source and target languages cannot be the same"
}
```

**Error Response (500)**:
```json
{
  "success": false,
  "error": "Unable to connect to translation service"
}
```

**Validation Rules**:
- `text`: Required, non-empty, max 5000 characters
- `sourceLang`: Required, must be in language map
- `targetLang`: Required, must be in language map
- Source and target cannot be the same

**Error Handling**:
| Error | Status | Message |
|-------|--------|---------|
| Empty text | 400 | "Text is required for translation" |
| No languages selected | 400 | "Source and target languages are required" |
| Invalid language | 400 | "Invalid language selection" |
| Same language | 400 | "Source and target languages cannot be the same" |
| API connection error | 500 | "Unable to connect to translation service" |
| Network error | 500 | "An error occurred during translation" |

### 2. GET /health

**Purpose**: Health check endpoint to verify server is running

**Endpoint**: `GET http://localhost:5000/health`

**Response (200)**:
```json
{
  "status": "Server is running",
  "timestamp": "2024-01-15T10:30:45.123Z"
}
```

## Frontend Features

### 1. Text Validation
```javascript
- Empty text check
- Character limit (5000)
- Language selection required
- Same language prevention
```

### 2. Copy to Clipboard
```javascript
- Uses Clipboard API (navigator.clipboard.writeText)
- Fallback to execCommand('copy') for older browsers
- Visual feedback (button text change)
- Success/error message display
```

### 3. Text-to-Speech
```javascript
- Uses Web Speech API (SpeechSynthesisUtterance)
- Auto-selects language based on target language
- Configurable rate, pitch, volume
- Stop functionality while speaking
- Event callbacks (onstart, onend, onerror)
```

### 4. Language Swap
```javascript
- Swaps source and target language dropdowns
- Also swaps input and output text if available
- User feedback message
```

### 5. Character Counter
```javascript
- Real-time character count
- Warning at 70% limit
- Error at 90% limit
- Prevents submission over limit
```

## Language Code Mappings

```javascript
{
  'English': 'en',
  'Telugu': 'te',
  'Hindi': 'hi',
  'Tamil': 'ta',
  'Kannada': 'kn',
  'Malayalam': 'ml',
  'French': 'fr',
  'German': 'de',
  'Spanish': 'es'
}
```

## Data Flow Diagram

```
User Input
    ↓
Input Validation
    ↓
Event Listener (Click)
    ↓
Fetch Request to Backend
    ↓
Backend Processing
    ├─ Validate Input
    ├─ Map Language Codes
    ├─ Call LibreTranslate API
    └─ Format Response
    ↓
Frontend Processing
    ├─ Check Response Status
    ├─ Display Result/Error
    └─ Update UI
    ↓
User Sees Translation
```

## CSS Architecture

### Layout System
- **CSS Grid**: Main layout, language row, info section
- **Flexbox**: Button containers, message display
- **Mobile First**: Base styles, then media queries

### Color Scheme
```css
Primary: #6366f1 (Indigo)
Primary Dark: #4f46e5
Secondary: #ec4899 (Pink)
Success: #10b981 (Green)
Error: #ef4444 (Red)
Warning: #f59e0b (Amber)
Background: #f8fafc (Light Gray)
Card: #ffffff (White)
Text: #1e293b (Slate)
```

### Responsive Breakpoints
```css
Desktop:    1024px+
Tablet:     768px - 1023px
Mobile:     480px - 767px
Small:      < 480px
```

## Performance Optimizations

1. **Frontend**:
   - Minimal JavaScript (no frameworks)
   - CSS animations use transform/opacity (GPU acceleration)
   - Event delegation for dynamic elements
   - Lazy character counting

2. **Backend**:
   - Axios for efficient HTTP requests
   - Proper error handling
   - CORS configured for efficient cross-domain requests
   - No database overhead

3. **API**:
   - Uses public LibreTranslate (no auth needed)
   - Typical response time: 1-3 seconds
   - Handles timeouts gracefully

## Security Considerations

1. **Input Validation**:
   - Character limit enforced
   - Language codes validated
   - Empty text prevention

2. **CORS**:
   - Enabled for all origins
   - Supports all HTTP methods needed
   - Headers properly configured

3. **Error Messages**:
   - Generic error messages for server errors
   - No sensitive data exposure
   - Safe error logging

## Browser APIs Used

### 1. Fetch API
```javascript
- POST requests with JSON body
- Error handling
- Response status checking
- Timeout simulation
```

### 2. Web Speech API
```javascript
- SpeechSynthesisUtterance
- Language selection
- Rate/pitch/volume control
- Event handling
```

### 3. Clipboard API
```javascript
- navigator.clipboard.writeText()
- Fallback to execCommand
- Success/error callbacks
```

### 4. DOM APIs
```javascript
- querySelector/getElementById
- addEventListener
- classList manipulation
- innerHTML/textContent
```

## Error Handling Flow

```
Frontend Error
    ↓
├─ Validation Error → Show message
├─ Fetch Error → Connection error
├─ API Error → Display from response
└─ Speech Error → Browser not supported
    ↓
User sees friendly error message
User can retry or clear and try again
```

## Testing Checklist

- [ ] All dropdowns populate correctly
- [ ] Translation works with each language pair
- [ ] Character counter updates in real-time
- [ ] Character limit prevents submission
- [ ] Copy button copies correct text
- [ ] Speak button reads correct language
- [ ] Swap button exchanges languages and text
- [ ] Clear button resets all fields
- [ ] Error messages display on invalid input
- [ ] Loading spinner shows during translation
- [ ] Responsive design on mobile (using DevTools)
- [ ] Keyboard shortcuts work
- [ ] Backend health check passes
- [ ] Multiple translations work consecutively

## Deployment Considerations

### Frontend
- Can be deployed to: Netlify, Vercel, GitHub Pages, AWS S3
- Requires CORS headers from backend
- No build process needed

### Backend
- Can be deployed to: Heroku, Railway, AWS, DigitalOcean
- Requires Node.js runtime
- Environment variables needed
- Port configuration required

### API
- Uses public LibreTranslate (no API key needed)
- Free tier has rate limits
- For production, consider self-hosted instance

## Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| CORS Error | Backend not running | Start backend with `npm start` |
| Empty translation | API error | Check internet, retry |
| Speech not working | Browser doesn't support | Use Chrome, Firefox, Safari |
| Copy not working | Clipboard API denied | Check browser permissions |
| Slow translation | Network latency | Check internet speed |
| Port 5000 in use | Another app using it | Change PORT in .env |

## Code Quality Standards

- **Comments**: Clear, concise documentation
- **Variable Names**: Descriptive, camelCase
- **Functions**: Single responsibility principle
- **Error Handling**: Comprehensive try-catch blocks
- **Validation**: Input validation at frontend and backend
- **Accessibility**: ARIA labels, semantic HTML
- **Performance**: No blocking operations

## Future Enhancements

1. Database for translation history
2. User authentication
3. Translation memory
4. Batch file translation
5. Integration with more APIs
6. Offline mode with service workers
7. Browser extensions
8. Mobile app (React Native)
9. Real-time collaborative translation
10. Advanced search filters

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Author**: Translator Tool Team
