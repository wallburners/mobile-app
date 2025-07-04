#import "RCTNativeKeyVault.h"
#import "wallburners-Swift.h"

@implementation RCTNativeKeyVault {
    NativeKeyVault *keyVault;
}

- (id) init {
  if (self = [super init]) {
    keyVault = [NativeKeyVault new];
  }
  return self;
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:(
  const facebook::react::ObjCTurboModule::InitParams &
)params {
  return std::make_shared<facebook::react::NativeKeyVaultSpecJSI>(params);
}

- (void)generatePrivateKey:(RCTPromiseResolveBlock)resolve
                    reject:(RCTPromiseRejectBlock)reject
{
  return [keyVault generatePrivateKey:resolve reject:reject];
}

- (void)decipherOnDisk:(NSString *)encryptedFileName
    pubRep:(NSString*)pubRep
    privRep:(NSString *)privRep
    ivHex:(NSString *)ivHex
    decryptedFileName:(NSString *)decryptedFileName
    resolve:(RCTPromiseResolveBlock)resolve
    reject:(RCTPromiseRejectBlock)reject
{
  return [keyVault decipherOnDisk:encryptedFileName pubRep:pubRep
                   privRep:privRep ivHex:ivHex
                   decryptedFileName:decryptedFileName
                   resolve: resolve
                           reject: reject];
}

- (void)getToken:(NSString *)challenge
    hostPubKeyHex:(NSString *)hostPubKeyHex
    regen:(BOOL)regen
    resolve:(RCTPromiseResolveBlock)resolve
    reject:(RCTPromiseRejectBlock)reject
{
  return [keyVault getToken:challenge hostPubKeyHex:hostPubKeyHex
                      regen:regen resolve:resolve reject:reject];
}

+ (NSString *)moduleName
{
  return @"NativeKeyVault";
}

@end
