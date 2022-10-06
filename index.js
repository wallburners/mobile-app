/**
 * @format
 */
import 'react-native-reanimated';

import {AppRegistry} from 'react-native';
import app from './src/app.js';
import {name as appName} from './app.json';
import {LanguageContextProvider} from './src/context/LanguageContext';

AppRegistry.registerComponent(appName, () => LanguageContextProvider);
