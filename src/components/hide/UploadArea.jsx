import { UploadCloud, ImageIcon } from "lucide-react";

const UploadArea = ({
  image,
  setImage,
  preview,
  setPreview,
  onImageLoad,
}) => {
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.type !== "image/png") {
      alert("Please select a PNG image.");
      return;
    }

    setImage(file);

    if (onImageLoad) {
      onImageLoad(file);
    }

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-[#fffade]">
          Upload Image
        </h2>

        <p className="mt-1 text-[#baa1d5]">
          Select a PNG image to hide your encrypted message.
        </p>
      </div>

      <label
        htmlFor="imageUpload"
        className="
          group
          flex
          min-h-[280px]
          cursor-pointer
          flex-col
          items-center
          justify-center
          rounded-3xl
          border-2
          border-dashed
          border-[#431194]/40
          bg-[#431194]/10
          p-8
          transition-all
          duration-300
          hover:border-[#baa1d5]
          hover:bg-[#431194]/20
        "
      >
        {!image ? (
          <>
            <div className="mb-6 rounded-full bg-[#431194]/20 p-5 transition duration-300 group-hover:scale-110">
              <UploadCloud
                size={48}
                className="text-[#e8d5b5]"
              />
            </div>

            <h3 className="text-2xl font-semibold text-[#fffade]">
              Drag & Drop
            </h3>

            <p className="mt-2 text-center text-[#baa1d5]">
              or click to browse your PNG image
            </p>

            <span className="mt-6 rounded-full border border-[#431194]/40 bg-[#431194]/20 px-5 py-2 text-sm text-[#e8d5b5]">
              PNG Images Only
            </span>
          </>
        ) : (
          <>
            <div className="rounded-full bg-[#431194]/20 p-5">
              <ImageIcon
                size={46}
                className="text-[#e8d5b5]"
              />
            </div>

            <h3 className="mt-5 text-xl font-semibold text-[#fffade]">
              Image Selected
            </h3>

            <p className="mt-3 max-w-xs truncate text-center text-[#baa1d5]">
              {image.name}
            </p>

            <button
              type="button"
              className="
                mt-6
                rounded-xl
                bg-[#431194]
                px-5
                py-3
                font-medium
                text-[#fffade]
                transition
                hover:bg-[#5b1dbd]
              "
            >
              Choose Another Image
            </button>
          </>
        )}
      </label>

      <input
        id="imageUpload"
        type="file"
        accept="image/png"
        className="hidden"
        onChange={handleImageChange}
      />
    </div>
  );
};

export default UploadArea;