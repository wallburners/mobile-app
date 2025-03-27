import React, { useState, useEffect, useContext, ReactNode } from "react";
import * as RNLocalize from 'react-native-localize';
import en from "../lang/en.js"
import fr from "../lang/fr.js"
import Config from '../utils/Config'

type LanguageContextType = {
    hello: string;
};

const LanguageContext = React.createContext<LanguageContextType>(
    {} as LanguageContextType,
);

const languageObj = {
    'en' : en,
    'fr' : fr,
}

interface LanguageContextProviderProps {
    children: ReactNode;
}

export const LanguageContextProvider: React.FC<LanguageContextProviderProps> = ({ children }) => {
    const [selectedLanguage, setSelectedLanguage] = useState('en')

    useEffect(() => {
        const currentLanguage = RNLocalize.findBestLanguageTag(
            Object.keys(languageObj).filter((k) => Config.langs.includes(k)),
        );
        setSelectedLanguage(currentLanguage?.languageTag || 'en');
    }, []);

    const value = {
        ...languageObj[selectedLanguage as "en" | "fr"],
    };
    return(
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useTranslation = () => useContext(LanguageContext);
