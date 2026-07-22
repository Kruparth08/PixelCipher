import { ImageIcon } from "lucide-react";

const ImagePreview = ({ preview }) => {
  return (
    <div className="space-y-5">

      {/* Heading */}
      <div>
        <h2 className="text-2xl font-bold text-[#fffade]">
          Image Preview
        </h2>

        <p className="mt-1 text-sm text-[#baa1d5]">
          Preview your selected image before embedding the encrypted message.
        </p>
      </div>

      {/* Preview Container */}
      <div
        className="
          group
          relative
          flex
          h-80
          items-center
          justify-center
          overflow-hidden
          rounded-3xl
          border
          border-[#431194]/40
          bg-white/[0.03]
          backdrop-blur-xl
          shadow-[0_0_30px_rgba(67,17,148,0.18)]
          transition-all
          duration-300
          hover:border-[#baa1d5]/40
          hover:shadow-[0_0_40px_rgba(67,17,148,0.35)]
        "
      >

        {/* Background Glow */}
        <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#431194]/15 blur-[100px]" />

        {preview ? (
          <img
            src={preview}
            alt="Preview"
            className="
              relative
              h-full
              w-full
              object-contain
              p-4
              transition-transform
              duration-500
              group-hover:scale-[1.02]
            "
          />
        ) : (
          <div className="relative flex flex-col items-center gap-4">

            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#baa1d5]/20 bg-[#431194]/20">

              <ImageIcon
                size={36}
                className="text-[#e8d5b5]"
              />

            </div>

            <div className="text-center">

              <p className="text-lg font-semibold text-[#fffade]">
                No Image Selected
              </p>

              <p className="mt-2 text-sm text-[#baa1d5]">
                Upload a PNG image to preview it here.
              </p>

            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default ImagePreview;