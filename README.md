# Voice Translator

A real-time voice translation application built with React, TypeScript, Socket.io, and Web Speech API.

## Overview

This application allows users to speak into their microphone, captures their speech using the Web Speech API, sends the text to a backend server via WebSocket, and displays translations in real-time.

## Features

- **Real-time voice recognition** using Web Speech API
- **WebSocket communication** with Socket.io for instant data transfer
- **Multiple language support** (Spanish, French, German, Italian, Japanese, Chinese)
- **Clean, responsive UI** with status indicators
- **TypeScript** for type safety on both frontend and backend
- **React Context** for state management

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite (build tool)
- Socket.io Client
- Web Speech API

### Backend
- Node.js
- Express
- Socket.io
- TypeScript
- Dotenv (environment variables)

## Prerequisites

- Node.js 18+ (or 20+ for newer Vite versions)
- npm or yarn
- Google Chrome (required for Web Speech API)

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd voice-translator
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 4. Environment Setup

Create a `.env` file in the `backend` directory:

```bash
cd ../backend
touch .env
```

Add the following to `backend/.env`:

```
PORT=3001
OPENAI_API_KEY=your_api_key_here
```

**Note:** The current implementation uses a mock translation. To use real OpenAI translations, you'll need to implement the OpenAI API integration in `backend/src/index.ts`.

## Running the Application

### Start Backend Server

```bash
# From the backend directory
cd backend
npm run dev
```

The backend will start on `http://localhost:3001`

### Start Frontend Development Server

```bash
# From the frontend directory (in a new terminal)
cd frontend
npm run dev
```

The frontend will start on `http://localhost:5173` or `http://localhost:5176`

### Access the Application

Open Google Chrome and navigate to the frontend URL (check your terminal for the exact port).

## How to Use

1. **Check Connection Status**: Ensure you see "Connected to server" in green
2. **Select Target Language**: Choose your desired translation language from the dropdown
3. **Click "Start Recording"**: Grant microphone permissions when prompted
4. **Speak Clearly**: The app will capture your speech and send it for translation
5. **View Translations**: Translations appear in real-time below the controls

## Project Structure

```
voice-translator/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── VoiceRecorder.tsx      # Voice input component
│   │   │   ├── VoiceRecorder.css
│   │   │   ├── TranslationList.tsx    # Translation display
│   │   │   └── TranslationList.css
│   │   ├── context/         # React Context for state
│   │   │   └── TranslationContext.tsx
│   │   ├── hooks/           # Custom React hooks
│   │   │   └── useSpeechRecognition.ts
│   │   ├── types/           # TypeScript type definitions
│   │   │   └── index.ts
│   │   ├── App.tsx          # Main app component
│   │   ├── App.css
│   │   ├── main.tsx         # Entry point
│   │   └── index.css
│   ├── package.json
│   └── vite.config.ts
│
└── backend/                 # Node.js backend server
    ├── src/
    │   └── index.ts         # Express + Socket.io server
    ├── .env                 # Environment variables
    ├── package.json
    └── tsconfig.json
```

## Key Design Decisions & Trade-offs

### 1. Web Speech API vs MediaRecorder API

**Choice: Web Speech API**

**Why:**
- Built-in speech-to-text conversion in the browser
- Automatically detects sentence boundaries
- Simpler data flow (text over WebSocket vs audio blobs)
- Lighter network usage

**Trade-offs:**
- Limited to Chrome/Chromium browsers
- Less control over audio quality
- Dependent on browser implementation

**Alternative:** MediaRecorder API would provide broader browser support but requires server-side speech-to-text processing (e.g., Whisper API).

### 2. Socket.io vs Raw WebSocket

**Choice: Socket.io**

**Why:**
- Auto-reconnection on connection loss
- Fallback transports if WebSocket is blocked
- Event-based API is cleaner (`socket.on('translate', ...)`)
- Built-in rooms/namespaces for scaling

**Trade-offs:**
- Slightly larger bundle size (~60KB)
- Additional abstraction layer

**Alternative:** Raw WebSocket would be lighter but requires manual reconnection logic.

### 3. React Context vs Zustand/Redux

**Choice: React Context + useState**

**Why:**
- Simple state requirements (translations array, connection status)
- No need for complex middleware or dev tools
- Minimal dependencies
- Easy to understand for junior developers

**Trade-offs:**
- Can cause re-renders in large apps
- No built-in persistence or time-travel debugging

**Alternative:** Zustand would be better for complex state with async actions.

### 4. Mock Translation vs Real AI API

**Current: Mock translation (returns `[LANG] originalText`)**

**Why:**
- Works immediately without API keys
- No rate limits or costs during development
- Easy to test the full flow

**To Implement Real Translation:**
Replace the `translateText` function in `backend/src/index.ts` with:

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
        content: `Translate the following to ${targetLang}: ${text}`
      }]
    })
  });

  const data = await response.json();
  return data.choices[0].message.content;
}
```

### 5. Preventing Infinite Translation Loop

**Solution: useRef to track last sent transcript**

The `VoiceRecorder` component uses `useRef` to store the last sent transcript. This prevents re-sending the same text when the component re-renders.

```typescript
const lastSentTranscript = useRef<string>('');

useEffect(() => {
  if (transcript && transcript !== lastSentTranscript.current) {
    sendTranslation(transcript, targetLang);
    lastSentTranscript.current = transcript;
  }
}, [transcript]);
```

## Performance Considerations

1. **WebSocket Connection**: Single persistent connection reduces overhead vs HTTP polling
2. **Continuous Speech Recognition**: `continuous: true` keeps recognition active
3. **Final Results Only**: `interimResults: false` reduces noise
4. **Component Optimization**: Could add `React.memo` if performance issues arise

## Error Handling

- Browser compatibility check for Web Speech API
- Socket.io connection status monitoring
- Error messages displayed to user
- Server-side try-catch blocks

## Future Improvements

1. **Add OpenAI API integration** for real translations
2. **Save translation history** to localStorage
3. **Export translations** as text/CSV
4. **Support more languages**
5. **Add interim results** for better UX
6. **Implement user authentication** for multi-user support
7. **Add audio playback** of translations (Text-to-Speech)
8. **Mobile responsive design improvements**
9. **Unit and integration tests**
10. **Docker containerization**

## Known Limitations

- Only works in Chrome/Chromium browsers (Web Speech API limitation)
- Requires microphone permissions
- Internet connection required for speech recognition
- No translation history persistence (clears on refresh)
- Single user per session (no authentication)

## Troubleshooting

### "Speech Recognition Not Supported"
- Use Google Chrome or Chromium-based browser
- Ensure you're on HTTPS or localhost

### "Disconnected" status
- Check that backend server is running on port 3001
- Verify frontend CORS settings match your frontend port
- Check browser console for connection errors

### Microphone not working
- Grant microphone permissions in browser
- Check system microphone settings
- Try a different browser

### Infinite translation loop (if encountered)
- Ensure `lastSentTranscript` ref is being used in VoiceRecorder
- Clear browser cache and reload

## License

MIT

## Author

Created as a full-stack coding challenge demonstrating:
- Real-time WebSocket communication
- Speech recognition integration
- React state management
- TypeScript best practices
- Clean code architecture
