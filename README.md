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
`adb logcat *:S ReactNative:V ReactNativeJS:V NativeKeyVault:V`

Version information must be changed in ios/Wallburners.xcodeproj/project.pbxproj
and android/app/build.gradle

Installing a Scaleway Mac for build/dev:
* Connect with VNC
* Optional: install Nomachine on mac (this includes authorizations in System preferences such as Accessibility and screen recording)
* Run Xcode at least once to agree to licence and install SDKs. If not prompted, you can add platforms in Settings>Components
* cd deployment/dev; source prep-mac XX.XX.XX.XX
* On the Mac:
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
  # As dictated by previous step:
  echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> /Users/m1/.zprofile
  eval "$(/opt/homebrew/bin/brew shellenv)"
  
  curl -o node.pkg 'https://nodejs.org/dist/v22.14.0/node-v22.14.0.pkg'
  sudo installer -pkg node.pkg -target /
  
  brew install cocoapods
  echo 'export NODE_OPTIONS=--openssl-legacy-provider' >>~/.zprofile
  echo 'export LANG=en_US.UTF-8' >>~/.zprofile
  # logout/login to get profiles updates
  
  KEYCHAIN_PASSWORD=`openssl rand -base64 20`
  security create-keychain -p "${KEYCHAIN_PASSWORD}" codesign.keychain
  security list-keychains -s codesign.keychain /Library/Keychains/System.keychain
  security unlock-keychain -p "${KEYCHAIN_PASSWORD}" codesign.keychain
  security set-keychain-settings -t 3600 -l codesign.keychain
  read -s CERT_PASSWORD
  security import ~/wb-signer.p12 -A -t cert -f pkcs12 -T /usr/bin/codesign -T /usr/bin/security -P $CERT_PASSWORD -k codesign.keychain
  security set-key-partition-list -S apple-tool:,apple: -s -k $KEYCHAIN_PASSWORD codesign.keychain
  
  # Add WWDev relations 2030 to system keychain:
  curl -o AppleWWDRCAG3.cer 'https://www.apple.com/certificateauthority/AppleWWDRCAG3.cer'
  sudo security import AppleWWDRCAG3.cer -k /Library/Keychains/System.keychain
  
  git clone git@github.com:wallburners/mobile-app.git
  cd mobile-app
  sudo corepack enable
  npx yarn install
  ./prep-brand ios
  cd ios
  # SDK iphoneos not located ? see below
  pod install
  cd .. && full-build ios BRAND

After installing XCode, it might help to do this if you get a "SDK iphoneos cannot be located" during pod install:
sudo xcode-select --switch /Applications/Xcode.app

You might run into issues running the app on the simulator because
of Babylon React Native (it will complain about "Building for iOS-simulator but linking...for iOS"). This is because you are on an
ARM arch and the project does not provide ARM binaries for the
simulator. The workaround is to use one of the Rosetta simulators
(e.g. Product>Destination>iPhone 16 (Rossetta)).
Also check what architectures are enabled in the Build configuration.

Android dev install.
After following the react-native instructions, please define
UPLOAD_KEYSTORE_PWD and UPLOAD_KEY_PWD in your ~/.gradle/gradle.properties
Also, make sure the following keystores are in the android/app folder:
debug.keystore, upload-key.keystore, wallburners.keystore

Generate new provisioning profiles on iOS (e.g. because the distribution
certificate expired)
* On a Mac, go to Keychain Access (in /System/Library/CoreServices/Applications through Finder>Go To Folder)
  * Create a login keychain if it does not exist
  * Make sure you don't have a private key selected (especially one already
  used for distribution).
  * Menu Keychain Access>Certificate Assistant>Request a Certificate From a
  Certificate Authority
  * Fill the form and generate the certSigningRequest file. This also created
  a private/public key pair in the "login" Keychain with the name specified
  in the form. If it did not, it will when importing the certificate.
* Go to developper.apple.com/account:
  * Create a new certificate for Apple Distribution.
  * Provide certSigningRequest
  * Download distribution.cer file
  * Create a provisioning profile with this certificate
  * Download the provisionprofile.mobileprovision file. It is the one to use
    for your app and uploaded by the prep-mac script in deployment/dev
    (e.g pnftprovisionprofile.mobileprovision).
* Install distribution.cer on the aforementioned Mac (double-click on it):
  * The private key now has a certificate associated to it in the keychain.
  * Right-click on it and export it. You must define a password for the p12
  file that is mentioned in this README as CERT_PASSWORD
  * When exporting the p12 file, you will be requested for a password, it is
  the password of the user doing the operation on the Mac.
  * The resulting p12 file is the wb-signer.p12 one used by the prep-mac script

To make screenshots (tested on Android but should work on iOS):
* Change config to point to int. and include the proper value for
  tokenIfNotGenerated (ask js-api if you don't know what is the value
  accepted by int to bypass AppAttest/PlayIntegrity checks).
* Run the app in the emulator
* Generate a QR code on int
* Take the d parameter of the URL of the QR code
* Use it in a link sent to the device (adb shell am start... see above for
  details).
