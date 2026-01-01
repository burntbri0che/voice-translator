// Just telling for reference: Import context provider and UI components
import { TranslationProvider } from './context/TranslationContext';
import { VoiceRecorder } from './components/VoiceRecorder';
import { TranslationList } from './components/TranslationList';
import './App.css';

// Just telling for reference: Main App component - wraps everything in TranslationProvider for state access
function App() {
  return (
    <TranslationProvider>
      <div className="app">
        <header className="app-header">
          <h1>Voice Translator</h1>
          <p>Speak and see real-time translations</p>
        </header>

        <main className="app-main">
          <VoiceRecorder />
          <TranslationList />
        </main>

        <footer className="app-footer">
          <p>Built with React, TypeScript, Socket.io, and Web Speech API</p>
        </footer>
      </div>
    </TranslationProvider>
  );
}

export default App;
