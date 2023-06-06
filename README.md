# mobile-app
Application mobile wallburners

LANCER METRO DANS UN TERMINAL (mostly useful to clean cache)<br/>
npm start -- --reset-cache

INSTALLATION DU PROJET (not so sure...)<br/>
npm install <br/>
./node_modules/.bin/rn-nodeify --hack --install //Pour rn-nodeify <br/>
cd ios && pod install

LANCEMENT PROJET <br/>
BRAND=personalnft ./run ios|android
If no BRAND provided, uses wallburners
I kept the npm run ios|android but they don't apply the branding, use with
extreme caution.

To test on int/pp, change domain in file brands/$BRAND/src/utils/Config.js

To open a transfer link, do:
adb shell am start -a "android.intent.action.VIEW" -d 'moonspace://Merci...'
