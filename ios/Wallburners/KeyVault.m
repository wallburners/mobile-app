#import <CommonCrypto/CommonCryptor.h>
#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(KeyVault, NSObject)

RCT_EXTERN_METHOD(
    generatePrivateKey:(RCTResponseSenderBlock)callback
)
RCT_EXTERN_METHOD(
    decipher:(NSString *)encryptedB64
    pubRep:(NSString*)pubRep
    privRep:(NSString *)privRep
    ivHex:(NSString *)ivHex
    cb:(RCTResponseSenderBlock)cb
)
RCT_EXTERN_METHOD(
    getHostToken:(RCTResponseSenderBlock)callback
)

@end
