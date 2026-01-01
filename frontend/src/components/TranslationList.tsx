import React from 'react';
import { useTranslation } from '../context/TranslationContext';
import './TranslationList.css';

// Just telling for reference: Component that displays list of all translations
export const TranslationList: React.FC = () => {
  const { translations } = useTranslation();

  // Just telling for reference: Show empty state when no translations yet
  if (translations.length === 0) {
    return (
      <div className="translation-list empty">
        <p>No translations yet. Start recording to see translations appear here!</p>
      </div>
    );
  }

  return (
    <div className="translation-list">
      <h2>Translations ({translations.length})</h2>
      <div className="translations-container">
        {/* Just telling for reference: Map through translations and display each */}
        {translations.map((translation) => (
          <div key={translation.id} className="translation-item">
            <div className="translation-header">
              <span className="language-badge">{translation.targetLang.toUpperCase()}</span>
              <span className="timestamp">
                {new Date(translation.timestamp).toLocaleTimeString()}
              </span>
            </div>
            <div className="translation-content">
              <div className="original">
                <label>Original:</label>
                <p>{translation.original}</p>
              </div>
              <div className="arrow">→</div>
              <div className="translated">
                <label>Translation:</label>
                <p>{translation.translated}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
