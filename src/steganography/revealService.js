import { extractBits } from "./decoder";

import { readHeader } from "./headerReader";

import { generateSeed } from "../utils/seed";

import { generateHash } from "../utils/hash";

import { decryptMessage } from "../utils/decryption";

import { binaryToByteArray } from "./helpers";



const HEADER_SIZE = 69;



export const revealMessageFromImage = async ({
  imageFile,
  password,
}) => {


  const image =
    new Image();



  const imageURL =
    URL.createObjectURL(
      imageFile
    );



  image.src =
    imageURL;



  await new Promise(
    (resolve, reject) => {

      image.onload = resolve;

      image.onerror = reject;

    }
  );



  const canvas =
    document.createElement(
      "canvas"
    );



  canvas.width =
    image.width;


  canvas.height =
    image.height;



  const ctx =
    canvas.getContext(
      "2d"
    );



  ctx.drawImage(
    image,
    0,
    0
  );



  const imageData =
    ctx.getImageData(
      0,
      0,
      canvas.width,
      canvas.height
    );



  URL.revokeObjectURL(
    imageURL
  );



  /*
    Generate same pixel sequence
    used during hiding
  */

  const seed =
    await generateSeed(
      password
    );



  /*
    Extract header
  */

  const headerBytes =
    extractBits(
      imageData,
      HEADER_SIZE * 8,
      seed
    );



  const header =
    readHeader(
      headerBytes
    );



  /*
    Extract encrypted payload
  */


  const encryptedBits =
    header.length * 8;



  const payloadBytes =
    extractBits(
      imageData,
      (HEADER_SIZE + header.length) * 8,
      seed
    );



  const encrypted =
    payloadBytes.slice(
      HEADER_SIZE
    );



  /*
    Verify checksum
  */


  const calculatedHash =
    await generateHash(
      encrypted
    );



  const checksumValid =
    calculatedHash.every(
      (byte, index) =>
        byte === header.checksum[index]
    );



  if(!checksumValid){

    throw new Error(
      "Image data corrupted"
    );

  }



  /*
    AES-GCM decrypt
  */


  const message =
    await decryptMessage({

      encrypted,

      salt:
        header.salt,

      iv:
        header.iv,

      password,

    });



  return message;

};