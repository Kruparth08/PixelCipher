export const stringToBytes = (text) => {
  const encoder = new TextEncoder();
  return encoder.encode(text);
};

export const bytesToString = (bytes) => {
  const decoder = new TextDecoder();
  return decoder.decode(bytes);
};

export const bytesToBinary = (bytes) => {
  let binary = "";

  for (const byte of bytes) {
    binary += byte.toString(2).padStart(8, "0");
  }

  return binary;
};

export const binaryToBytes = (binary) => {
  const bytes = [];

  for (let i = 0; i < binary.length; i += 8) {
    const chunk = binary.slice(i, i + 8);

    bytes.push(parseInt(chunk, 2));
  }

  return new Uint8Array(bytes);
};