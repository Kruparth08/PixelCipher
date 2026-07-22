export const generateSalt = () => {
  return crypto.getRandomValues(new Uint8Array(16));
};

export const generateIV = () => {
  return crypto.getRandomValues(new Uint8Array(12));
};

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

const deriveKey = async (password, salt) => {
  const keyMaterial = await getKeyMaterial(password);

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
    ["encrypt", "decrypt"]
  );
};

export const encryptMessage = async (
  message,
  password
) => {
  const encoder = new TextEncoder();

  const salt = generateSalt();

  const iv = generateIV();

  const key = await deriveKey(
    password,
    salt
  );

  const encrypted = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
    },
    key,
    encoder.encode(message)
  );

  return {
    encrypted: new Uint8Array(encrypted),
    salt,
    iv,
  };
};
