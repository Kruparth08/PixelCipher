export const loadImage = (file) => {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => {
      resolve(image);
    };

    image.onerror = () => {
      reject(new Error("Failed to load image."));
    };

    image.src = URL.createObjectURL(file);
  });
};

export const getImageData = async (file) => {
  const image = await loadImage(file);

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  canvas.width = image.width;
  canvas.height = image.height;

  context.drawImage(image, 0, 0);

  const imageData = context.getImageData(
    0,
    0,
    canvas.width,
    canvas.height
  );

  return {
    canvas,
    context,
    imageData,
    width: canvas.width,
    height: canvas.height,
  };
};