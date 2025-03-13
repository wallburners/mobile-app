import UIKit
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider

import GoogleMaps

@main
class AppDelegate: RCTAppDelegate {
  static func protectWithTextField(view: UIView) {
      // UITextField to protect against screenshots. See
      // https://github.com/devCracker/ScreenGuard-iOS
      let secureTF = UITextField()
      secureTF.backgroundColor = UIColor.red
      secureTF.translatesAutoresizingMaskIntoConstraints = true
      secureTF.isSecureTextEntry = true
  
      view.addSubview(secureTF)
      secureTF.isUserInteractionEnabled = false
      view.sendSubviewToBack(secureTF)
      view.layer.superlayer?.addSublayer(secureTF.layer)
      secureTF.layer.sublayers?.last?.addSublayer(view.layer)
  
      secureTF.topAnchor.constraint(equalTo: view.topAnchor, constant: 0).isActive = true
      secureTF.bottomAnchor.constraint(equalTo: view.bottomAnchor, constant: 0).isActive = true
      secureTF.leadingAnchor.constraint(equalTo: view.leadingAnchor, constant: 0).isActive = true
      secureTF.trailingAnchor.constraint(equalTo: view.trailingAnchor, constant: 0).isActive = true
  }

  override func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey : Any]? = nil) -> Bool {
    GMSServices.provideAPIKey("AIzaSyAn25miI0V6kobrEr1nRvcphLQpPKbAAq4")
    self.moduleName="Wallburners";
    self.dependencyProvider = RCTAppDependencyProvider()
 
    // You can add your custom initial props in the dictionary below.
    // They will be passed down to the ViewController used by React Native.
    self.initialProps = [:]
    let res = super.application(application, didFinishLaunchingWithOptions: launchOptions)

    // Trying to protect rootView this way fails (app crashes right away)
    // because there is a cycle in layers
    for v in self.window.rootViewController?.view.subviews ?? [] {
      AppDelegate.protectWithTextField(view: v);
    }
    return res
  }
 
  override func sourceURL(for bridge: RCTBridge) -> URL? {
    self.bundleURL()
  }
 
  override func bundleURL() -> URL? {
#if DEBUG
    RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
#else
    Bundle.main.url(forResource: "main", withExtension: "jsbundle")
#endif
  }
}
