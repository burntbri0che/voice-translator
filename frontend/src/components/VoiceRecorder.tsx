import React, { useEffect, useState, useRef } from 'react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useTranslation } from '../context/TranslationContext';
import './VoiceRecorder.css';

// Just telling for reference: Component that handles voice recording UI and controls
export const VoiceRecorder: React.FC = () => {
  const { isListening, transcript, startListening, stopListening, isSupported, error } =
    useSpeechRecognition();
  const { sendTranslation, isConnected } = useTranslation();
  const [targetLang, setTargetLang] = useState('es');
  const lastSentTranscript = useRef<string>('');

  // Just telling for reference: Send transcript for translation when it changes (prevents infinite loop with useRef)
  useEffect(() => {
    if (transcript && transcript.trim() && transcript !== lastSentTranscript.current) {
      console.log('New transcript detected, sending for translation:', transcript);
      sendTranslation(transcript, targetLang);
      lastSentTranscript.current = transcript;
    }
  }, [transcript, targetLang, sendTranslation]);

  // Just telling for reference: Show error if browser doesn't support Speech API
  if (!isSupported) {
    return (
      <div className="voice-recorder error">
        <h2>Speech Recognition Not Supported</h2>
        <p>Please use Google Chrome for speech recognition features.</p>
      </div>
    );
  }

  return (
    <div className="voice-recorder">
      <h2>Voice Translator</h2>

      {/* Just telling for reference: Status indicators for connection and listening state */}
      <div className="status-indicators">
        <div className={`status ${isConnected ? 'connected' : 'disconnected'}`}>
          {isConnected ? 'Connected to server' : 'Disconnected'}
        </div>
        <div className={`status ${isListening ? 'listening' : ''}`}>
          {isListening ? 'Listening...' : 'Not listening'}
        </div>
      </div>

      {/* Just telling for reference: Language selector dropdown */}
      <div className="language-selector">
        <label htmlFor="target-lang">Translate to: </label>
        <select
          id="target-lang"
          value={targetLang}
          onChange={(e) => setTargetLang(e.target.value)}
          disabled={isListening}
        >
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="de">German</option>
          <option value="it">Italian</option>
          <option value="ja">Japanese</option>
          <option value="zh">Chinese</option>
        </select>
      </div>

      {/* Just telling for reference: Start/Stop recording controls */}
      <div className="controls">
        {!isListening ? (
          <button
            onClick={startListening}
            className="btn btn-start"
            disabled={!isConnected}
          >
            Start Recording
          </button>
        ) : (
          <button onClick={stopListening} className="btn btn-stop">
            Stop Recording
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      {/* Just telling for reference: Display last captured transcript */}
      {transcript && (
        <div className="transcript">
          <h3>Last captured:</h3>
          <p>{transcript}</p>
        </div>
      )}
    </div>
  );
};
