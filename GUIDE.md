# Voice Translator - Project Guide

## What This Application Does

A real-time voice translation application that:
1. Listens to your voice through the microphone
2. Converts speech to text using Web Speech API
3. Sends text to backend via WebSocket
4. Backend processes and translates the text
5. Sends translation back to frontend in real-time
6. Displays translations on the UI

---

## How to Run

### Backend
```bash
cd backend
npm install
npm run dev
```
Server runs on http://localhost:3001

### Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on http://localhost:5173 or http://localhost:5176

### Usage
1. Open Chrome browser (required for Web Speech API)
2. Navigate to frontend URL
3. Click "Start Recording"
4. Grant microphone permissions
5. Speak clearly
6. Watch translations appear in real-time

---

## Technology Stack & Why We Used Each

### Frontend Technologies

**React**
- Why: Component-based architecture makes UI development modular and maintainable
- Why: Virtual DOM provides efficient rendering
- Why: Large ecosystem and community support

**TypeScript**
- Why: Type safety catches bugs at compile time instead of runtime
- Why: Better IDE autocomplete and IntelliSense
- Why: Self-documenting code through type definitions
- Why: Easier refactoring with confidence

**Vite**
- Why: Extremely fast development server with Hot Module Replacement (HMR)
- Why: Faster than Create React App
- Why: Modern build tool optimized for ES modules

**Socket.io Client**
- Why: Real-time bidirectional communication with backend
- Why: Auto-reconnection when connection drops
- Why: Event-based API is cleaner than raw WebSocket
- Why: Fallback transports if WebSocket is blocked

**Web Speech API**
- Why: Built-in browser speech-to-text (no external API needed)
- Why: Automatically detects sentence boundaries
- Why: Simpler than recording audio and sending to server
- Why: Lower bandwidth usage (text vs audio)

**React Context API**
- Why: Share state (translations, connection status) across components
- Why: Avoid prop drilling through multiple component levels
- Why: Simpler than Redux for this scale of application
- Why: Built into React (no extra dependencies)

### Backend Technologies

**Node.js + Express**
- Why: JavaScript on both frontend and backend (code reuse, same language)
- Why: Express provides minimal, fast HTTP server
- Why: Non-blocking I/O perfect for real-time applications
- Why: Large ecosystem of packages

**Socket.io Server**
- Why: Real-time WebSocket server that pairs with Socket.io client
- Why: Handles connection management automatically
- Why: Room/namespace support for scaling to multiple users
- Why: Built-in heartbeat mechanism for connection health

**TypeScript (Backend)**
- Why: Same benefits as frontend TypeScript
- Why: Type-safe API contracts between frontend and backend
- Why: Catch errors before deployment

**CORS**
- Why: Allows frontend (running on different port) to connect to backend
- Why: Security feature that prevents unauthorized cross-origin requests

**dotenv**
- Why: Keeps API keys and secrets out of code
- Why: Different configurations for dev/staging/production
- Why: Never accidentally commit secrets to Git

---

## Architecture Decisions

### Why Socket.io over Raw WebSocket?
- Auto-reconnection built-in
- Event-based API is more intuitive
- Fallback transports (long-polling if WebSocket blocked)
- Binary support for future audio streaming

### Why Web Speech API over MediaRecorder?
- Speech-to-text happens in browser (no server processing)
- Lighter network usage (text vs audio blobs)
- Automatically handles sentence detection
- Trade-off: Only works in Chrome/Chromium browsers

### Why Context API over Redux/Zustand?
- Simple state requirements (translations array, connection status)
- No need for middleware or dev tools
- Less boilerplate code
- Sufficient for this application scale

### Why Mock Translation?
- Works immediately without API keys
- No rate limits or costs during development
- Easy to replace with real API (OpenAI, Google Translate) later
- Demonstrates full flow without dependencies

---

## Project Structure

```
voice-translator/
├── backend/
│   ├── src/
│   │   └── index.ts           # Express + Socket.io server
│   ├── .env                   # Environment variables (not committed)
│   ├── package.json           # Dependencies and scripts
│   └── tsconfig.json          # TypeScript configuration
│
└── frontend/
    ├── src/
    │   ├── components/        # UI components
    │   │   ├── VoiceRecorder.tsx
    │   │   ├── VoiceRecorder.css
    │   │   ├── TranslationList.tsx
    │   │   └── TranslationList.css
    │   ├── context/           # React Context for state
    │   │   └── TranslationContext.tsx
    │   ├── hooks/             # Custom React hooks
    │   │   └── useSpeechRecognition.ts
    │   ├── types/             # TypeScript types
    │   │   └── index.ts
    │   ├── App.tsx            # Main component
    │   ├── App.css
    │   ├── main.tsx           # Entry point
    │   └── index.css
    ├── package.json
    └── vite.config.ts
```

---

## Key Features

### Real-time Communication
- WebSocket connection via Socket.io
- Instant data transfer between client and server
- Connection status monitoring

### Speech Recognition
- Continuous listening mode
- Final results only (no interim noise)
- Automatic sentence detection

### State Management
- React Context provides global state
- Translations stored in array
- Connection status tracked

### Error Handling
- Browser compatibility checks
- Socket connection error handling
- User-friendly error messages

### UI/UX
- Status indicators (connected/disconnected, listening/not listening)
- Language selector
- Clean, responsive design
- Real-time translation display

---

## Environment Variables

### Backend (.env)
```
PORT=3001
OPENAI_API_KEY=your_api_key_here
```

---

## Browser Compatibility

**Required:** Google Chrome or Chromium-based browsers

**Why:** Web Speech API has best support in Chrome. Other browsers have limited or no support.

---

## Limitations

- Chrome/Chromium only (Web Speech API limitation)
- Requires microphone permissions
- Internet connection required
- No persistent storage (translations lost on refresh)
- Current translation is mocked (can integrate real API)

---

## Future Integration: Real Translation API

To add real OpenAI translation, replace the `translateText` function in `backend/src/index.ts`:

```typescript
async function translateText(text: string, targetLang: string): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [{
        role: 'user',
        content: `Translate to ${targetLang}: ${text}`
      }]
    })
  });
  const data = await response.json();
  return data.choices[0].message.content;
}
```
