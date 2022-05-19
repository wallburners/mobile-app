import React, { useState, useEffect, useContext } from "react";
import * as RNLocalize from 'react-native-localize';
import Config from '../utils/Config';
import en from "../lang/en.json"
import fr from "../lang/fr.json"
import App from '../app'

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
            Object.keys(languageObj),
        );
        setSelectedLanguage(currentLanguage?.languageTag || 'en');
    }, []);

    const value = {
        ...languageObj[selectedLanguage as "en" | "fr"][Config.brand],
    };
    return(
        <LanguageContext.Provider value={value}>
            <App/>
        </LanguageContext.Provider>
    );
};

export const useTranslation = () => useContext(LanguageContext);
