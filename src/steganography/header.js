const MAGIC =
new TextEncoder()
.encode("PCPH");


const VERSION = 1;



export const createHeader = (
  salt,
  iv,
  encryptedLength,
  checksum
) => {


  const header =
    new Uint8Array(
      4 + 1 + 16 + 12 + 4 + 32
    );



  let offset = 0;



  header.set(
    MAGIC,
    offset
  );

  offset += 4;



  header[offset] =
    VERSION;

  offset += 1;



  header.set(
    salt,
    offset
  );

  offset += 16;



  header.set(
    iv,
    offset
  );

  offset += 12;



  header.set(
    new Uint8Array(
      new Uint32Array([
        encryptedLength
      ]).buffer
    ),
    offset
  );

  offset += 4;



  header.set(
    checksum,
    offset
  );



  return header;

};




export const createPayload = async (
  encrypted,
  salt,
  iv,
  checksum
) => {


  const header =
    createHeader(
      salt,
      iv,
      encrypted.length,
      checksum
    );



  const payload =
    new Uint8Array(
      header.length +
      encrypted.length
    );



  payload.set(
    header,
    0
  );


  payload.set(
    encrypted,
    header.length
  );



  return payload;

};