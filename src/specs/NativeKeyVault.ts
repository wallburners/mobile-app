import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export type PrivKeyType = {
  privRep: string;
  pubKeyHex: string;
};

export interface Spec extends TurboModule {
  generatePrivateKey(): Promise<PrivKeyType>;
  decipherOnDisk(
    encryptedFileName: string,
    pubRep: string,
    privRep: string,
    ivHex: string,
    decryptedFileName: string,
  ): Promise<void>;
  getToken(
    srvChallenge: string,
    hostPubKeyHex: string,
    regen: boolean,
  ): Promise<string>;
}

export default TurboModuleRegistry.getEnforcing<Spec>(
  'NativeKeyVault',
);
