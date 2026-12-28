import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Language } from '../utils/translations';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: typeof translations['pt'];
}

const LANGUAGE_STORAGE_KEY = 'inua_language';

const isSupportedLanguage = (value: string | null): value is Language => {
    return value === 'pt' || value === 'es' || value === 'en';
};

const detectInitialLanguage = (): Language => {
    try {
        const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (isSupportedLanguage(saved)) {
            return saved;
        }
    } catch {
        // Ignore storage errors in restricted environments
    }

    if (typeof navigator !== 'undefined') {
        const browserLangs = navigator.languages?.length
            ? navigator.languages
            : [navigator.language];

        for (const rawLang of browserLangs) {
            if (!rawLang) continue;
            const normalized = rawLang.toLowerCase();
            if (normalized.startsWith('pt')) return 'pt';
            if (normalized.startsWith('es')) return 'es';
            if (normalized.startsWith('en')) return 'en';
        }

        // Fallback to English for other international browser languages
        if (browserLangs.length > 0) {
            return 'en';
        }
    }

    return 'pt';
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<Language>(detectInitialLanguage);

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        try {
            localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
        } catch {
            // Ignore storage errors in restricted environments
        }
    };

    const value = {
        language,
        setLanguage,
        t: translations[language],
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};