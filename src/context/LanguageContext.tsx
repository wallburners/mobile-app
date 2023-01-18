import React, { useState, useEffect, useContext } from "react";
import * as RNLocalize from 'react-native-localize';
import en from "../lang/en.js"
import fr from "../lang/fr.js"
import App from '../app'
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

export const LanguageContextProvider: React.FC = ({children}) => {
    const [selectedLanguage, setSelectedLanguage] = useState('en')

    useEffect(() => {
        const currentLanguage = RNLocalize.findBestAvailableLanguage(
            Object.keys(languageObj).filter((k) => Config.langs.includes(k)),
        );
        setSelectedLanguage(currentLanguage?.languageTag || 'en');
    }, []);

    const value = {
        ...languageObj[selectedLanguage as "en" | "fr"],
    };
    return(
        <LanguageContext.Provider value={value}>
            <App/>
        </LanguageContext.Provider>
    );
};

export const useTranslation = () => useContext(LanguageContext);
