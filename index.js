/**
 * @format
 */
import {AppRegistry} from 'react-native';
import app from './src/App.tsx';
import {name as appName} from './app.json';
import {LanguageContextProvider} from './src/context/LanguageContext';

AppRegistry.registerComponent(appName, () => LanguageContextProvider);
