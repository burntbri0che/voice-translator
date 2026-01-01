import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import type { Translation, TranslationContextType } from '../types/index';

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const SOCKET_URL = 'http://localhost:3001';

interface TranslationProviderProps {
  children: ReactNode;
}

// Just telling for reference: Provider component that manages Socket.io connection and translation state
export const TranslationProvider: React.FC<TranslationProviderProps> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [translations, setTranslations] = useState<Translation[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  // Just telling for reference: Establish Socket.io connection on mount
  useEffect(() => {
    const newSocket = io(SOCKET_URL);

    // Just telling for reference: Socket event handlers
    newSocket.on('connect', () => {
      console.log('Connected to server');
      setIsConnected(true);
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from server');
      setIsConnected(false);
    });

    // Listen for translations from server
    newSocket.on('translation', (data: Translation) => {
      console.log('Received translation:', data);
      const translationWithId = {
        ...data,
        id: Date.now().toString() + Math.random().toString(36)
      };
      setTranslations((prev) => [...prev, translationWithId]);
    });

    newSocket.on('error', (error: { message: string }) => {
      console.error('Server error:', error.message);
      alert(`Translation error: ${error.message}`);
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, []);

  // Just telling for reference: Function to send translation request to backend
  const sendTranslation = (text: string, targetLang: string = 'es') => {
    if (socket && isConnected) {
      console.log('Sending translation request:', { text, targetLang });
      socket.emit('translate', { text, targetLang });
    } else {
      console.error('Socket not connected');
      alert('Not connected to server. Please refresh the page.');
    }
  };

  return (
    <TranslationContext.Provider value={{ translations, isConnected, sendTranslation }}>
      {children}
    </TranslationContext.Provider>
  );
};

// Just telling for reference: Custom hook to access translation context
export const useTranslation = (): TranslationContextType => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
