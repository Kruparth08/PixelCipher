import { binaryToByteArray } from "./helpers";

import { generatePixelPositions } from "./randomizer";



export const extractBits = (
  imageData,
  bitLength,
  seed
) => {


  const pixels =
    imageData.data;



  const totalPixels =
    pixels.length / 4;



  const positions =
    generatePixelPositions(
      totalPixels,
      bitLength,
      seed
    );



  let binary = "";



  let extracted = 0;



  for(
    const position of positions
  ){


    const pixelIndex =
      position * 4;



    // Red

    if(extracted < bitLength){

      binary +=
        (
          pixels[pixelIndex]
          &
          1
        ).toString();


      extracted++;

    }



    // Green

    if(extracted < bitLength){

      binary +=
        (
          pixels[pixelIndex + 1]
          &
          1
        ).toString();


      extracted++;

    }



    // Blue

    if(extracted < bitLength){

      binary +=
        (
          pixels[pixelIndex + 2]
          &
          1
        ).toString();


      extracted++;

    }



  }



  return binaryToByteArray(
    binary
  );

};