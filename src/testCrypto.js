import { encryptMessage } from "./utils/encryption";

import { decryptMessage } from "./utils/decryption";


const test = async()=>{


const encrypted =
await encryptMessage(
"Hello PixelCipher",
"secret123"
);



const decrypted =
await decryptMessage({

encrypted: encrypted.encrypted,

salt: encrypted.salt,

iv: encrypted.iv,

password:"secret123"

});



console.log(decrypted);


};


test();