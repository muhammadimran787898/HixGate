// Sample code snippets for PIN encryption
export const codeSnippets = {
  pinEncryptionSnippets: {
    Python: `from cryptography.hazmat.primitives import serialization
    from cryptography.hazmat.primitives.asymmetric import padding
    from cryptography.hazmat.primitives import hashes
    import base64
    
    
    def encrypt_and_encode(message, public_key_pem):
       """
       Encrypts a PIN using RSA with the provided public key,
       converts the encrypted data to a binary string, and base64 encodes it.
       :param message: The plaintext message to encrypt (string)
       :param public_key_pem: The public key in PEM format (bytes)
       :return: A dictionary with base64 encoded ciphertext
       """
       # Load the public key
       public_key = serialization.load_pem_public_key(public_key_pem)
    
    
       # Encrypt the message
       ciphertext = public_key.encrypt(
           message.encode('utf-8'),
           padding.OAEP(
               mgf=padding.MGF1(algorithm=hashes.SHA1()),
               algorithm=hashes.SHA1(),
               label=None
           )
       )
    
    
       # Convert encrypted data to binary string
       binary_ciphertext = ''.join(format(byte, '08b') for byte in ciphertext)
    
    
       # Base64 encode the ciphertext
       base64_ciphertext = base64.b64encode(ciphertext).decode('utf-8')
    
    
       return {
           'base64_ciphertext': base64_ciphertext
       }
    
    
    # Example usage
    sample_public_key_pem = b"""-----BEGIN PUBLIC KEY-----
    MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAwvrZEM8Y2hB60oLYwPab
    4JDfu6eO3G6yMok7to/5YELif/X/f4c0dxb/mP+1+upQbK8OP41aFmk0cxlAEUhO
    +3DYqIo8J6w9fFHItcSr3K0xxBrs5Vck6cm1rpRjXqo/n+xq9IAuPmb1kbAU7Mgc
    loTQgvlQYpybru69f2lFSY1Z3T7l/qgUcYT66fp3FYXiBupUWKPEtHxj5P7NQrAe
    XwXSM7xIDHxmfXhBdliEar7i/NZ9ob8jSwJ1Ul2pZW3vmjAoDsJvlV0D7arJ5bhd
    JK9vxiX+UWtRBiT+HEOmIUWiru97szHBSHp7ib8QzsrKCsRDfGgvjFhe/KNheh+r
    bwIDAQAB
    -----END PUBLIC KEY-----"""
    sample_pin = "1234"
    result = encrypt_and_encode(sample_pin, sample_public_key_pem)
    print("Base64 encoded ciphertext:", result['base64_ciphertext'])`,
  },
  decryptionSnippets: {
    python: `import base64
import json
from Crypto.Cipher import AES
from Crypto.PublicKey import RSA
from Crypto.Util.Padding import unpad
from Crypto.Cipher import PKCS1_OAEP

# Your RSA private key (replace with your actual private key)
agent="SAFARICOM-CONSORTIUM-SANDBOX"
production_private_key = """-----BEGIN PRIVATE KEY-----
Sample Private Key
-----END PRIVATE KEY-----"""

# Function to decrypt AES key using RSA private key
def decrypt_with_rsa(private_key, encrypted_data):
    rsa_key = RSA.import_key(private_key)
    cipher = PKCS1_OAEP.new(rsa_key)
    decrypted_data = cipher.decrypt(base64.b64decode(encrypted_data))
    return base64.b64decode(decrypted_data)

# Function to decrypt AES-encrypted data
def decrypt_with_aes(encrypted_data, aes_key, iv):
    cipher = AES.new(aes_key, AES.MODE_CBC, iv)
    decrypted_data = unpad(cipher.decrypt(base64.b64decode(encrypted_data)), AES.block_size)
    return decrypted_data.decode()

# Main execution
def main():
    # Combined base64 string from encryption
    combined_base64 = "sample PII"

    # Split the combined base64 string to get encrypted AES key, IV, and JSON data
    combined_string = base64.b64decode(combined_base64).decode()
    encrypted_aes_key, encrypted_iv, encrypted_json_data = combined_string.split(":")

    # Decrypt the AES key and IV using the RSA private key
    aes_key = decrypt_with_rsa(production_private_key, encrypted_aes_key)
    iv = decrypt_with_rsa(production_private_key, encrypted_iv)

    # Decrypt the JSON data using the AES key and IV
    decrypted_json_data = decrypt_with_aes(encrypted_json_data, aes_key, iv)

    # Load the decrypted JSON data
    data = json.loads(decrypted_json_data)

    # Output the decrypted JSON data
    print("Decrypted JSON Data:", json.dumps(data, indent=2))

if __name__ == "__main__":
    main()`,
    Java:`import javax.crypto.Cipher;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.security.KeyFactory;
import java.security.PrivateKey;
import java.security.spec.PKCS8EncodedKeySpec;
import java.util.Base64;
import org.json.JSONObject;
import javax.crypto.BadPaddingException;

public class DecryptionUtil {
    private static final String PRIVATE_KEY = "-----BEGIN PRIVATE KEY-----\n" +
            "MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDsrl9AOLD+40Hk\n" +
            "kkmMl09CSNs1EjHtfGNjf/8qsp2whNbaMqay676xYz0z/p8fVxZmqDmQPo+N6a0v\n" +
            "8mvF7feesHzNVxqHFnasMsaJNYbJ61hiNwAg5YUsXAbvKKs0tHt06xbk5YOiVKq6\n" +
            "2tGfSpcwBztW/fvx44nC8+35Jj4KUpgs7COHi0kvvHatMMAojrCoLUx9r0EYq/Yw\n" +
            "IDjDE2mArSsHsiSxawc30z9klDYHYWMTTK4ydcH4Otf7VEgN8aBfkwft7MqQawTH\n" +
            "/h12kmensTBIkXfUG8jKR4eRNv+X9tlbzKcJhL74bxLQC/xGiQy+5uUkHvfoL2Bm\n" +
            "XLvUL019AgMBAAECggEAGCK7YDtdF/kJK1Zxp/khd4MiJi9/UOuvikzaCBAj6DAm\n" +
            "ZXo8fqAaF6Z6Q3byjMnJj9lq2VdP4KsU4qqoK+HVr7npWC/1lWizMbc8gMR+b3vk\n" +
            "96Bf49A+vDnRk9+ZVJbCb4yuY9Q15Wlt6ap5LZ3NJ3QtVx8vwJ3cBWSbqXMpaM2L\n" +
            "i2rOisbHWoBpVKk9ED0A518WWuOioEtbc8vLzspsr2+RtZkBOtiqCILhrrtqmarK\n" +
            "F+KzFLZ79eNGhaBm5EYXF7YVMo+xsk0rSBJmtuFWSV8F6Xpva8Hq7GrO8KdAIX45\n" +
            "cCAk0fv9PUw0yghfoJggBNKlt/X6g+lN3MMJn6oXvwKBgQD4oprMIs/2k6WkxFRW\n" +
            "PzkMlwB0UXOlBeHrcv4QLbLrCvR8XAuijMFjCEMWp+WR354Wp3zqlNMUdohq3fQx\n" +
            "XKjMgaiS8gdxg6ZdBFrPUoLJZyRz26MhiDhcZcgowK+loXew1UixnFehJMv4BxC2\n" +
            "eeuAw4/70sZdsVJN0f9OMNqegwKBgQDzsR7GERfCy36TdOOtPXgl/yjIIvafFUKz\n" +
            "Q1Uh47ingLlzAPeP+IA2Zxvh9r4hHCxkQMb5cBt0Kyz3zxAz1GRStZfI+1NRjhQz\n" +
            "A3XLSTIoHGc//BISxQ9t3GJIdWSzKpWlZlYB3uliZRCcBiezVzGmRh/AFZ7pmYND\n" +
            "DwJeUiqj/wKBgQDy2niSvcodkZewuWebGoPRrUhvVQO9A2LpBFfuW4SwGfI16f4f\n" +
            "Vpap8W7+GR6d/iq++/eCdb069pBGuecDs/rYTijm5uqoUKvVnSRJ7tD6gflUBQtw\n" +
            "/En4zh3U2Gh4Qp/TJHCtswTQzE1CRTxoz+tcySfBE95Xs5StmFlj+UoAmwKBgHdU\n" +
            "mFktLZF5zHWwm3zNyPPySqoWVOX5pzvZEOsTc+yyIB2sr42UhlQdkY3JIblc7m/5\n" +
            "OHYU65yrN83xW2HF84p82eLVDyu0gzenzhrJsQHrRrQSX1dJoBCQBqCsu67wf28K\n" +
            "+brYyTghfUypxu8PF4TwecO50qNZROmlg+dkHPVJAoGAa4bUU9gIUfNS0DhScdOn\n" +
            "Fxsw/dLtCOaDoyVqmk1WNM6GKz1MlGAU5wdI/72P5YtzfwFRIpLfbXXhscOUBcCH\n" +
            "i3OaJk8zEBDeyjzoDJcQtXiPoDYMdAJayXdXlZV78mPmQVXajFWK0j0XyIWQMOpa\n" +
            "UFx2ql+SG5nuWBfB8+2s6wM=\n" +
            "-----END PRIVATE KEY-----";

    // Decrypt AES key using RSA private key
    private static byte[] decryptWithRSA(String privateKey, String encryptedData) throws Exception {
        // Remove header, footer, and newlines from private key
        String pkcs8Pem = privateKey.replace("-----BEGIN PRIVATE KEY-----", "")
                                  .replace("-----END PRIVATE KEY-----", "")
                                  .replaceAll("\\s+", "");

                                  // Debug print
        
        // Convert base64 private key to bytes
        byte[] pkcs8EncodedBytes = Base64.getDecoder().decode(pkcs8Pem);
        
        // Get private key instance
        PKCS8EncodedKeySpec keySpec = new PKCS8EncodedKeySpec(pkcs8EncodedBytes);
        KeyFactory kf = KeyFactory.getInstance("RSA");
        PrivateKey privKey = kf.generatePrivate(keySpec);
        
        // Initialize cipher and decrypt
        Cipher cipher = Cipher.getInstance("RSA/ECB/OAEPWithSHA-1AndMGF1Padding");
        cipher.init(Cipher.DECRYPT_MODE, privKey);
        
        // Decrypt and decode the base64 data
        byte[] encryptedBytes = Base64.getDecoder().decode(encryptedData);
        byte[] decryptedBytes = cipher.doFinal(encryptedBytes);
        return Base64.getDecoder().decode(decryptedBytes);
    }

    // Decrypt data using AES
    private static String decryptWithAES(String encryptedData, byte[] aesKey, byte[] iv) throws Exception {
        // Initialize cipher with AES key and IV
        SecretKeySpec secretKey = new SecretKeySpec(aesKey, "AES");
        IvParameterSpec ivSpec = new IvParameterSpec(iv);
        Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
        cipher.init(Cipher.DECRYPT_MODE, secretKey, ivSpec);
        
        // Decrypt the base64 encoded data
        byte[] encryptedBytes = Base64.getDecoder().decode(encryptedData);
        byte[] decryptedBytes = cipher.doFinal(encryptedBytes);
        
        return new String(decryptedBytes);
    }

    public static void main(String[] args) {
        try {
            //  <------------------------------------------------The PII goes here

            String combinedBase64 = "PII GOES HERE";

            // Decode the combined base64 string
            byte[] decodedBytes = Base64.getDecoder().decode(combinedBase64);
            String combinedString = new String(decodedBytes);

            // Split the string into its components
            String[] parts = combinedString.split(":");
            String encryptedAesKey = parts[0];
            String encryptedIv = parts[1];
            String encryptedJsonData = parts[2];

            // Decrypt the AES key and IV using RSA
            byte[] aesKey = decryptWithRSA(PRIVATE_KEY, encryptedAesKey);
            byte[] iv = decryptWithRSA(PRIVATE_KEY, encryptedIv);

            // Decrypt the JSON data using AES
            String decryptedJsonData = decryptWithAES(encryptedJsonData, aesKey, iv);

            // Parse and print the JSON data
            JSONObject jsonObject = new JSONObject(decryptedJsonData);
            System.out.println("Decrypted JSON Data: " + jsonObject.toString(2));

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}`
  },
  obtainJWTTokenSnippet: {
    cURL: `curl -X GET "{base_url}/v1/hie-auth?key=YOUR-CONSUMER-KEY" \\
  -H "Authorization: Basic $(echo -n 'YOUR-USERNAME:YOUR-PASSWORD' | base64)"`,
    Python: `import requests
import base64

# Credentials
username = "YOUR-USERNAME"
password = "YOUR-PASSWORD"
consumer_key = "YOUR-CONSUMER-KEY"

# Create Basic Auth header
credentials = f"{username}:{password}"
basic_auth = base64.b64encode(credentials.encode()).decode()

# Make the request
response = requests.get(
    f"{base_url}/v1/hie-auth?key={consumer_key}",
    headers={
        "Authorization": f"Basic {basic_auth}"
    }
)

# Get the JWT token
token = response.json()["token"]`,
  },
  usingJWTTokenSnippets: {
    cURL: `curl -X GET "{base_url}/v1/facility-search?facility_code=FACILITY_CODE_HERE" \\
    -H "Authorization: Bearer TOKEN_HERE"`,
  },
  selfGenerateJWTToken: {
    python: `import jwt
import datetime

key = "your-key-here"
secret = "your-secret-here"
now = datetime.datetime.utcnow()

payload = {
    "key": key,
    "iat": now,
    "exp": now + datetime.timedelta(seconds=20)
}

token = jwt.encode(payload, secret, algorithm="HS256")
print(f"Generated JWT: {token}")`,
  },
}
