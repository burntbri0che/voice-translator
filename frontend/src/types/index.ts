// Just telling for reference: Define TypeScript interfaces for type safety

// Translation object structure
export interface Translation {
  id: string;
  original: string;
  translated: string;
  targetLang: string;
  timestamp: string;
}

// Translation Context shape - what the context provides to components
export interface TranslationContextType {
  translations: Translation[];
  isConnected: boolean;
  sendTranslation: (text: string, targetLang?: string) => void;
}
