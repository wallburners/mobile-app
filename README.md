# mobile-app
Application mobile wallburners

LANCER METRO DANS UN TERMINAL (mostly useful to clean cache)<br/>
npm start -- --reset-cache

INSTALLATION DU PROJET<br/>
npx yarn install <br/>
cd ios && pod install

LANCEMENT PROJET <br/>
BRAND=personalnft ./run ios|android
If no BRAND provided, uses wallburners
I kept the npm run ios|android but they don't apply the branding, use with
extreme caution.

To test on int/pp, change domain in file brands/$BRAND/src/utils/Config.js

To open a transfer link, do:
adb shell am start -a "android.intent.action.VIEW" -d 'moonspace://Merci...'
or
xcrun simctl openurl booted 'moonspace://Please...'
CAREFUL with accents in French, they will give you some Invalid URL.

To see JS+KeyVault logs on android:
`adb logcat *:S ReactNative:V ReactNativeJS:V KeyVault:V`

Version information must be changed in ios/RnDiffApp.xcodeproj/project.pbxproj
and android/app/build.gradle
