package com.wallburners;

import android.os.Build;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import android.util.Base64InputStream;
import android.util.Base64OutputStream;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.RequiresApi;

import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import java.io.IOException;
import java.io.StringWriter;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.math.BigInteger;
import java.security.InvalidAlgorithmParameterException;
import java.security.InvalidKeyException;
import java.security.KeyFactory;
import java.security.KeyPair;
import java.security.KeyPairGenerator;
import java.security.KeyStore;
import java.security.KeyStoreException;
import java.security.NoSuchAlgorithmException;
import java.security.NoSuchProviderException;
import java.security.PrivateKey;
import java.security.SecureRandom;
import java.security.UnrecoverableEntryException;
import java.security.cert.CertificateException;
import java.security.interfaces.ECPublicKey;
import java.security.spec.ECGenParameterSpec;
import java.security.spec.ECParameterSpec;
import java.security.spec.ECPoint;
import java.security.spec.ECPublicKeySpec;
import java.security.spec.PKCS8EncodedKeySpec;
import java.util.Arrays;

import javax.crypto.BadPaddingException;
import javax.crypto.Cipher;
import javax.crypto.CipherInputStream;
import javax.crypto.IllegalBlockSizeException;
import javax.crypto.KeyAgreement;
import javax.crypto.KeyGenerator;
import javax.crypto.NoSuchPaddingException;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;

public class KeyVault extends ReactContextBaseJavaModule {

    private static final String TAG = "KeyVault";

    KeyVault(ReactApplicationContext context) {
        super(context);
    }

    @NonNull
    @Override
    public String getName() {
        return "KeyVault";
    }

    private static String formatHex(byte[] data) {
        final StringWriter w = new StringWriter();
        for (byte b : data) {
            final String s = Integer.toHexString(b);
            switch (s.length()) {
                case 1:
                    w.append("0").append(s);
                    break;
                case 2:
                    w.append(s);
                    break;
                case 8:
                    w.append(s.substring(6));
                    break;
                default:
                    Log.e(TAG, "Unexpected byte length");
            }
        }
        return w.toString();
    }

    private static byte[] parseHex(String s) {
        int len = s.length();
        byte[] data = new byte[len / 2];
        for (int i = 0; i < len; i += 2) {
            data[i / 2] = (byte) ((Character.digit(s.charAt(i), 16) << 4)
                    + Character.digit(s.charAt(i + 1), 16));
        }
        return data;
    }

    private static byte[] toUncompressedPoint(final ECPublicKey publicKey) {
        int keySizeBytes = (publicKey.getParams().getOrder().bitLength() + Byte.SIZE - 1)
                / Byte.SIZE;
        final byte[] uncompressedPoint = new byte[/*1 +*/ 2 * keySizeBytes];
        int offset = 0;
        //uncompressedPoint[offset++] = 0x04;
        final byte[] x = publicKey.getW().getAffineX().toByteArray();
        if (x.length <= keySizeBytes) {
            System.arraycopy(x, 0, uncompressedPoint, offset + keySizeBytes
                    - x.length, x.length);
        } else if (x.length == keySizeBytes + 1 && x[0] == 0) {
            System.arraycopy(x, 1, uncompressedPoint, offset, keySizeBytes);
        } else {
            throw new IllegalStateException("x value is too large");
        }
        offset += keySizeBytes;
        final byte[] y = publicKey.getW().getAffineY().toByteArray();
        if (y.length <= keySizeBytes) {
            System.arraycopy(y, 0, uncompressedPoint, offset + keySizeBytes
                    - y.length, y.length);
        } else if (y.length == keySizeBytes + 1 && y[0] == 0) {
            System.arraycopy(y, 1, uncompressedPoint, offset, keySizeBytes);
        } else {
            throw new IllegalStateException("y value is too large");
        }
        return uncompressedPoint;
    }

    private final static ECParameterSpec params;

    static {
        KeyPairGenerator kpg = null;
        try {
            kpg = KeyPairGenerator.getInstance("EC");
            kpg.initialize(new ECGenParameterSpec("prime256v1"));
        } catch (NoSuchAlgorithmException | InvalidAlgorithmParameterException e) {
            Log.e(TAG, "Unable to init.", e);
        }
        KeyPair keyPair = kpg.generateKeyPair();
        params = ((ECPublicKey) keyPair.getPublic()).getParams();
    }

    private static ECPublicKey fromUncompressedPoint(final byte[] uncompressedPoint)
            throws Exception {
        int offset = 0;
        int keySizeBytes = (params.getOrder().bitLength() + Byte.SIZE - 1)
                / Byte.SIZE;
        if (uncompressedPoint.length != 2 * keySizeBytes) {
            throw new IllegalArgumentException(
                    "Invalid uncompressedPoint encoding, not the correct size");
        }

        final BigInteger x = new BigInteger(1, Arrays.copyOfRange(
                uncompressedPoint, offset, offset + keySizeBytes));
        offset += keySizeBytes;
        final BigInteger y = new BigInteger(1, Arrays.copyOfRange(
                uncompressedPoint, offset, offset + keySizeBytes));
        final ECPoint w = new ECPoint(x, y);
        final ECPublicKeySpec ecPublicKeySpec = new ECPublicKeySpec(w, params);
        final KeyFactory keyFactory = KeyFactory.getInstance("EC");
        return (ECPublicKey) keyFactory.generatePublic(ecPublicKeySpec);
    }

    @ReactMethod
    public void getHostToken(@NonNull Callback cb) throws NoSuchAlgorithmException,
            BadPaddingException, InvalidAlgorithmParameterException,
            NoSuchPaddingException, InvalidKeyException, IllegalBlockSizeException {
        Log.i(TAG, "Generating host token");
        byte[] iv = new byte[16];
        new SecureRandom().nextBytes(iv);
        Log.d(TAG, "iv:" + formatHex(iv));
        byte[] secret = {
                (byte) 0x55, (byte) 0x32, (byte) 0x5e, (byte) 0x68, (byte) 0x64,
                (byte) 0xcf, (byte) 0x75, (byte) 0xa8, (byte) 0x6c, (byte) 0x6a,
                (byte) 0xf4, (byte) 0x9e, (byte) 0xcc, (byte) 0x7f, (byte) 0x45,
                (byte) 0xa4, (byte) 0xc8, (byte) 0x5c, (byte) 0xc8, (byte) 0xa6,
                (byte) 0x71, (byte) 0x5c, (byte) 0xcd, (byte) 0xb1, (byte) 0x69,
                (byte) 0x49, (byte) 0x5c, (byte) 0x2f, (byte) 0x41, (byte) 0x1b,
                (byte) 0x84, (byte) 0xae
        };
        SecretKey key = new SecretKeySpec(secret, 0, 32, "AES");
        String data = Long.toString(System.currentTimeMillis() / 1000);
        Cipher cipher = Cipher.getInstance("AES/CBC/PKCS7Padding");
        cipher.init(Cipher.ENCRYPT_MODE, key, new IvParameterSpec(iv));
        byte[] ciphered = cipher.doFinal(data.getBytes());
        byte[] token = Arrays.copyOf(iv, iv.length + ciphered.length);
        System.arraycopy(ciphered, 0, token, iv.length, ciphered.length);
        cb.invoke(Base64.encodeToString(token, Base64.NO_WRAP));
    }

    private static final String ANDROID_KEYSTORE = "AndroidKeyStore";
    @RequiresApi(api = Build.VERSION_CODES.M)
    @ReactMethod
    public void generatePrivateKey(Callback cb) throws InvalidAlgorithmParameterException,
            NoSuchAlgorithmException, NoSuchProviderException, IllegalBlockSizeException, BadPaddingException, InvalidKeyException, KeyStoreException, CertificateException, IOException, UnrecoverableEntryException, NoSuchPaddingException {
        Log.d(TAG, "Generating private key");
        final String keyEntry = "wbk" + Long.toString(System.currentTimeMillis());
        KeyPair keyPair;
        String privRep;
        //if (Build.VERSION.SDK_INT > Build.VERSION_CODES.S) {
	if (false) {
            // Generate key pair directly in keystore
            KeyPairGenerator kpg = KeyPairGenerator.getInstance(
                    KeyProperties.KEY_ALGORITHM_EC, ANDROID_KEYSTORE);
            //kpg.initialize(new KeyGenParameterSpec.Builder(
            //        keyEntry, KeyProperties.PURPOSE_AGREE_KEY
            //).setAlgorithmParameterSpec(new ECGenParameterSpec("prime256v1")).build());
            keyPair = kpg.generateKeyPair();
            privRep = keyEntry;
        } else {
            // Generate keypair in RAM but encrypt the private one with a keystore key.
            KeyPairGenerator kpg = KeyPairGenerator.getInstance("EC");
            kpg.initialize(new ECGenParameterSpec("prime256v1"));
            keyPair = kpg.generateKeyPair();
            KeyGenerator kg = KeyGenerator.getInstance(
                    KeyProperties.KEY_ALGORITHM_AES, ANDROID_KEYSTORE);
            kg.init(new KeyGenParameterSpec.Builder(
                    keyEntry, KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT
            ).setKeySize(256).setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                    .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build());
            kg.generateKey(); // Expected to return null
            KeyStore keyStore = KeyStore.getInstance(ANDROID_KEYSTORE);
            keyStore.load(null);
            SecretKey secretKey = ((KeyStore.SecretKeyEntry) keyStore.getEntry(
                    keyEntry, null
            )).getSecretKey();
            final Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
            cipher.init(Cipher.ENCRYPT_MODE, secretKey);
            byte[] cipheredPrivKey = cipher.doFinal(keyPair.getPrivate().getEncoded());
            privRep = keyEntry + "-" + formatHex(cipher.getIV()) + "-" + formatHex(cipheredPrivKey);
        }
        String publicKeyHex = formatHex(toUncompressedPoint((ECPublicKey) keyPair.getPublic()));
        Log.d(TAG, "Public: " + publicKeyHex);
        String privateKeyHex = formatHex(keyPair.getPrivate().getEncoded());
        cb.invoke(privRep, publicKeyHex);
    }

    @ReactMethod
    public void decipherOnDisk(String encryptedFileName,
                               String pubRep, String privRep, String ivHex,
                               String decryptedFileName,
                               Callback cb) throws Exception {
      final InputStream eis = new FileInputStream(encryptedFileName);
      final OutputStream cos = new FileOutputStream(decryptedFileName);
      decipher(eis, pubRep, privRep, ivHex, cos);
      cb.invoke();
    }

    private void decipher(InputStream encryptedStream,
                          String pubRep, String privRep, String ivHex,
                          OutputStream clearStream) throws Exception {
        Log.d(TAG, "Decrypting: " + pubRep + "/" + privRep + "/" + ivHex);
        final String[] priv = privRep.split("-");
        final String keyEntry = priv[0];
        KeyAgreement ka;
        PrivateKey privKey;
        if (priv.length == 3) {
            // Android Keystore does not support KeyAgreement
            ka = KeyAgreement.getInstance("ECDH");
            KeyStore keyStore = KeyStore.getInstance(ANDROID_KEYSTORE);
            keyStore.load(null);
            SecretKey secretKey = ((KeyStore.SecretKeyEntry) keyStore.getEntry(
                    keyEntry, null
            )).getSecretKey();
            byte[] iv = parseHex(priv[1]);
            final Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
            cipher.init(Cipher.DECRYPT_MODE, secretKey, new GCMParameterSpec(128, iv));
            byte[] cipheredPrivKey = parseHex(priv[2]);
            byte[] privateKey = cipher.doFinal(cipheredPrivKey);
            privKey = KeyFactory.getInstance("EC").generatePrivate(new PKCS8EncodedKeySpec(privateKey));
        } else {
            ka = KeyAgreement.getInstance("ECDH", ANDROID_KEYSTORE);
            KeyStore keyStore = KeyStore.getInstance(ANDROID_KEYSTORE);
            keyStore.load(null);
            KeyStore.PrivateKeyEntry e = (KeyStore.PrivateKeyEntry) keyStore.getEntry(keyEntry, null);
            privKey = e.getPrivateKey();
        }
        Log.d(TAG, "Private key really used is : " + formatHex(privKey.getEncoded()));
        ka.init(privKey);
        ECPublicKey pubKey = fromUncompressedPoint(parseHex(pubRep));
        ka.doPhase(pubKey, true);
        byte[] sharedSecret = ka.generateSecret();
        Log.d(TAG, "Shared secret is : " + formatHex(sharedSecret));
        byte[] iv = parseHex(ivHex);
        Cipher cipher = Cipher.getInstance("AES/CBC/PKCS7Padding");
        SecretKey secret = new SecretKeySpec(sharedSecret, 0, sharedSecret.length, "AES");
        cipher.init(Cipher.DECRYPT_MODE, secret, new IvParameterSpec(iv));
        final CipherInputStream cis = new CipherInputStream(encryptedStream, cipher);
        byte[] buf = new byte[8192];
        int length;
        while ((length = cis.read(buf)) > 0) {
            clearStream.write(buf, 0, length);
        }
        cis.close();
        clearStream.flush();
        clearStream.close();
    }
}
