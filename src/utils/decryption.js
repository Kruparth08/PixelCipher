const getKeyMaterial = async (password) => {

  const encoder = new TextEncoder();


  return crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveKey"]
  );

};



const deriveKey = async (
  password,
  salt
) => {


  const keyMaterial =
    await getKeyMaterial(password);



  return crypto.subtle.deriveKey(

    {
      name: "PBKDF2",
      salt,
      iterations: 100000,
      hash: "SHA-256",
    },

    keyMaterial,

    {
      name: "AES-GCM",
      length: 256,
    },

    false,

    [
      "decrypt"
    ]

  );

};





export const decryptMessage = async ({
  encrypted,
  salt,
  iv,
  password,
}) => {


  const key =
    await deriveKey(
      password,
      salt
    );



  const decrypted =
    await crypto.subtle.decrypt(

      {
        name:"AES-GCM",
        iv,
      },

      key,

      encrypted

    );



  const decoder =
    new TextDecoder();



  return decoder.decode(
    decrypted
  );

};