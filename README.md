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

Installing a Scaleway Mac for build/dev:
As long as Scaleway does not have Ventura images:
* Connect with VNC
* Install Nomachine on mac (this includes authorizations in System preferences such as Accessibility and screen recording)
* Install XCode. Run it at least once to agree to licence and install SDKs
* cd deployment/dev; source prep-mac XX.XX.XX.XX
* On the Mac:
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
  # As dictated by previous step:
  echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> /Users/m1/.zprofile
  eval "$(/opt/homebrew/bin/brew shellenv)"
  
  curl -o node.pkg 'https://nodejs.org/dist/v18.8.0/node-v18.8.0.pkg'
  sudo installer -pkg node.pkg -target /
  
  brew install cocoapods
  echo 'export NODE_OPTIONS=--openssl-legacy-provider' >>~/.zprofile
  echo 'export LANG=en_US.UTF-8' >>~/.zprofile
  # logout/login to get profiles updates
  
  KEYCHAIN_PASSWORD=`openssl rand -base64 20`
  security create-keychain -p "${KEYCHAIN_PASSWORD}" codesign.keychain
  security list-keychains -s codesign.keychain /Library/Keychains/System.keychain
  security unlock-keychain -p "${KEYCHAIN_PASSWORD}" codesign.keychain
  security set-keychain-settings codesign.keychain
  read CERT_PASSWORD
  security import ~/wb-signer.p12 -A -t cert -f pkcs12 -T /usr/bin/codesign -T /usr/bin/security -P $CERT_PASSWORD -k codesign.keychain
  security set-key-partition-list -S apple-tool:,apple: -s -k $KEYCHAIN_PASSWORD codesign.keychain
  
  # Add WWDev relations 2030 to system keychain:
  curl -o AppleWWDRCAG3.cer 'https://www.apple.com/certificateauthority/AppleWWDRCAG3.cer'
  sudo security import AppleWWDRCAG3.cer -k /Library/Keychains/System.keychain
  
  git clone git@github.com:wallburners/mobile-app.git
  cd mobile-app
  npx yarn install
  ./prep-brand ios
  cd ios
  # SDK iphoneos not located ? see below
  pod install
  cd .. && full-build ios wallburners

After installing XCode, it might help to do this if you get a "SDK iphoneos cannot be located" during pod install:
sudo xcode-select --switch /Applications/Xcode.app
