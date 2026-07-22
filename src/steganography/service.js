import { encryptMessage } from "../utils/encryption";

import { createPayload } from "./header";

import { encodeData } from "./encoder";

import { generateSeed } from "../utils/seed";

import { generateHash } from "../utils/hash";


export const hideMessageInImage = async ({
  imageFile,
  message,
  password,
}) => {

  // 1. Load image into canvas

  const image = new Image();

  image.src = URL.createObjectURL(imageFile);


  await new Promise((resolve, reject) => {

    image.onload = resolve;

    image.onerror = reject;

  });


  const canvas =
    document.createElement("canvas");


  const context =
    canvas.getContext("2d");


  canvas.width =
    image.width;


  canvas.height =
    image.height;


  context.drawImage(
    image,
    0,
    0
  );


  // 2. Get pixels

  const imageData =
    context.getImageData(
      0,
      0,
      canvas.width,
      canvas.height
    );



  // 3. Encrypt message

  const encrypted =
    await encryptMessage(
      message,
      password
    );



  // 4. Create payload

  const checksum =
await generateHash(
 encrypted.encrypted
);



const payload =
await createPayload(
 encrypted.encrypted,
 encrypted.salt,
 encrypted.iv,
 checksum
);



  // 5. Hide payload

  const seed = await generateSeed(password);


const encodedImage =
  encodeData(
    imageData,
    payload,
    seed
  );



  // 6. Put modified pixels back

  context.putImageData(
    encodedImage,
    0,
    0
  );



  // 7. Convert canvas to PNG

  const output =
    canvas.toDataURL(
      "image/png"
    );


  return output;

};