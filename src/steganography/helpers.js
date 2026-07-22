export const byteToBinary = (byte) => {
  return byte
    .toString(2)
    .padStart(8, "0");
};


export const binaryToByteArray = (binary) => {
  const bytes = [];

  for(let i = 0; i < binary.length; i += 8){

    const byte = binary.slice(i, i + 8);

    bytes.push(
      parseInt(byte, 2)
    );
  }

  return new Uint8Array(bytes);
};


export const bytesToBinary = (bytes) => {

  let binary = "";

  for(const byte of bytes){

    binary += byteToBinary(byte);

  }

  return binary;

};