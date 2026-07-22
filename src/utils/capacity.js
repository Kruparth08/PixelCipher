export const calculateCapacity = (width, height) => {
  const totalPixels = width * height;

  // We use R,G,B channels
  const totalBits = totalPixels * 3;

  const totalBytes = Math.floor(totalBits / 8);

  return {
    totalPixels,
    totalBits,
    totalBytes,
  };
};