export const generatePixelPositions = (
  totalPixels,
  requiredBits,
  seed
) => {


  const positions = [];

  let value = seed;



  const random = () => {


  seed =
    Math.imul(
      1664525,
      seed
    )
    +
    1013904223;



  seed =
    seed >>> 0;



  return seed / 4294967296;

};



  while(
    positions.length < requiredBits
  ){

    const position =
      Math.floor(
        random() * totalPixels
      );


    if(
      !positions.includes(position)
    ){

      positions.push(position);

    }

  }



  return positions;

};