import { bytesToBinary } from "./helpers";

import { generatePixelPositions } from "./randomizer";


export const encodeData = (
  imageData,
  payload,
  seed
) => {


  const binaryData =
    bytesToBinary(payload);



  const pixels =
    imageData.data;



  const totalPixels =
    pixels.length / 4;



  const requiredBits =
    binaryData.length;



  const availableBits =
    totalPixels * 3;



  if(requiredBits > availableBits){

    throw new Error(
      "Image does not have enough capacity"
    );

  }



  const positions =
    generatePixelPositions(
      totalPixels,
      requiredBits,
      seed
    );



  let dataIndex = 0;



  for(
    const position of positions
  ){


    const pixelIndex =
      position * 4;



    // Red channel

    if(dataIndex < requiredBits){

      pixels[pixelIndex] =
        (pixels[pixelIndex] & 254)
        |
        Number(
          binaryData[dataIndex]
        );


      dataIndex++;

    }



    // Green channel

    if(dataIndex < requiredBits){

      pixels[pixelIndex + 1] =
        (
          pixels[pixelIndex + 1]
          &
          254
        )
        |
        Number(
          binaryData[dataIndex]
        );


      dataIndex++;

    }



    // Blue channel

    if(dataIndex < requiredBits){

      pixels[pixelIndex + 2] =
        (
          pixels[pixelIndex + 2]
          &
          254
        )
        |
        Number(
          binaryData[dataIndex]
        );


      dataIndex++;

    }


  }



  return imageData;

};