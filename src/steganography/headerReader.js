const MAGIC = "PCPH";


export const readHeader = (
  bytes
) => {

  const decoder =
    new TextDecoder();



  const magic =
    decoder.decode(
      bytes.slice(0,4)
    );



  if(magic !== MAGIC){

    throw new Error(
      "No PixelCipher data found"
    );

  }



  const version =
    bytes[4];



  const salt =
    bytes.slice(
      5,
      21
    );



  const iv =
    bytes.slice(
      21,
      33
    );



  const lengthBytes =
    bytes.slice(
      33,
      37
    );



  const length =
    new Uint32Array(
      lengthBytes.buffer
    )[0];

    const checksum =
    bytes.slice(
    37,
    69
    );



  return {

    version,

    salt,

    iv,

    length,

    checksum

  };

};