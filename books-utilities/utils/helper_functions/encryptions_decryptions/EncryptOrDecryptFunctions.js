// import CryptoJS from 'crypto-js';


// Encryption function
const encryptData = (data, secretKey) => {
    try {
        // // Encrypt the plaintext using AES encryption (CBC mode and PKCS7 padding)
        // const ciphertext = CryptoJS.AES.encrypt(data, secretKey);

        // // Concatenate the IV and the ciphertext for secure transmission
        // const encryptedData = ciphertext.toString();
        // return encryptedData; // Return the encrypted payload

        return data;
    } catch (error) {
        return null;
    }
};

// Decryption function
const decryptData = (encryptedData, secretKey) => {
    try {
        // let UTFformat = decodeURIComponent(encryptedData);
        // // Decrypt the data using AES with the key and secretKey
        // const bytes = CryptoJS.AES.decrypt(UTFformat, secretKey);

        // // Convert the decrypted bytes to a UTF-8 string (original plaintext)
        // const plaintext = bytes.toString(CryptoJS.enc.Utf8);
        // return plaintext; // Return the original data

        return encryptedData;
    } catch (error) {
        console.log(error?.message);
        return null;
    }
};


export { encryptData, decryptData };
