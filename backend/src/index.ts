// Just telling for reference: Import required packages for the backend
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

// Just telling for reference: Set up Express server with CORS and HTTP server for Socket.io
const app = express();
app.use(cors());
const httpServer = createServer(app);

// Just telling for reference: Configure Socket.io with CORS to allow frontend connections
const io = new Server(httpServer, {
  cors: {
    origin: ["http://localhost:5173", "http://localhost:5176"],
    methods: ["GET", "POST"]
  }
});

// Just telling for reference: Mock translation function - replace with real API in production
async function translateText(text: string, targetLang: string = 'es'): Promise<string> {
  console.log(`Translating: "${text}" to ${targetLang}`);

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  // Mock response - returns [LANG] original_text
  return `[${targetLang.toUpperCase()}] ${text}`;
}

// Just telling for reference: Handle Socket.io connections and translation requests
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Listen for translate events from frontend
  socket.on('translate', async (data: { text: string; targetLang?: string }) => {
    try {
      console.log('Received translation request:', data);

      const translation = await translateText(data.text, data.targetLang || 'es');

      // Send translation back to client
      socket.emit('translation', {
        original: data.text,
        translated: translation,
        targetLang: data.targetLang || 'es',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Translation error:', error);
      socket.emit('error', { message: 'Translation failed' });
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Just telling for reference: Start the server
const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
