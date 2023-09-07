#import "AppDelegate.h"
#import "Orientation.h"

#import <React/RCTBundleURLProvider.h>
#import <React/RCTLinkingManager.h>

#import <GoogleMaps/GoogleMaps.h>

static void protectWithTextField(UIView *view) {
  // UITextField to protect against screenshots. See
  // https://github.com/devCracker/ScreenGuard-iOS
  UITextField *secureTF = [UITextField new];
  secureTF.backgroundColor = UIColor.redColor;
  secureTF.translatesAutoresizingMaskIntoConstraints = true;
  secureTF.secureTextEntry = true;
  
  [view addSubview: secureTF];
  secureTF.userInteractionEnabled = false;
  [view sendSubviewToBack:secureTF];
  [view.layer.superlayer addSublayer:secureTF.layer];
  [secureTF.layer.sublayers.firstObject addSublayer:view.layer];
  
  [secureTF.topAnchor constraintEqualToAnchor:view.topAnchor constant:0].active = true;
  [secureTF.bottomAnchor constraintEqualToAnchor:view.bottomAnchor
                         constant:0].active = true;
  [secureTF.leadingAnchor constraintEqualToAnchor:view.leadingAnchor
                                         constant:0].active = true;
  [secureTF.trailingAnchor constraintEqualToAnchor:view.trailingAnchor
                                          constant:0].active = true;
}

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions

{
  [GMSServices provideAPIKey:@"AIzaSyAn25miI0V6kobrEr1nRvcphLQpPKbAAq4"];
  self.moduleName=@"Wallburners";
  // You can add your custom initial props in the dictionary below.
  // They will be passed down to the ViewController used by React Native.
  self.initialProps = @{};
  BOOL res = [super application:application didFinishLaunchingWithOptions:launchOptions];

  // Trying to protect rootView this way fails (app crashes right away)
  // because there is a cycle in layers
  for (UIView* v in self.window.rootViewController.view.subviews) {
    protectWithTextField(v);
  }
  return res;
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}

- (BOOL)application:(UIApplication *)application
   openURL:(NSURL *)url
   options:(NSDictionary<UIApplicationOpenURLOptionsKey,id> *)options
{
  return [RCTLinkingManager application:application openURL:url options:options];
}

- (BOOL)application:(UIApplication *)application continueUserActivity:(nonnull NSUserActivity *)userActivity
 restorationHandler:(nonnull void (^)(NSArray<id<UIUserActivityRestoring>> * _Nullable))restorationHandler
{
 return [RCTLinkingManager application:application
                  continueUserActivity:userActivity
                    restorationHandler:restorationHandler];
}

@end
