#import <CommonCrypto/CommonCryptor.h>
#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(KeyVault, NSObject)

RCT_EXTERN_METHOD(
    generatePrivateKey:(RCTResponseSenderBlock)callback
)
RCT_EXTERN_METHOD(
    decipherOnDisk:(NSString *)encryptedFileName
    pubRep:(NSString*)pubRep
    privRep:(NSString *)privRep
    ivHex:(NSString *)ivHex
    decryptedFileName:(NSString *)decryptedFileName
    cb:(RCTResponseSenderBlock)cb
)
RCT_EXTERN_METHOD(
    getToken:(NSString *)challenge
    hostPubKeyHex:(NSString *)hostPubKeyHex
    regen:(BOOL)regen
    callback:(RCTResponseSenderBlock)callback
)

@end
