import { useState } from "react";

import UploadArea from "../components/hide/UploadArea";
import ImagePreview from "../components/hide/ImagePreview";
import MessageBox from "../components/hide/MessageBox";
import PasswordBox from "../components/hide/PasswordBox";
import CapacityBar from "../components/hide/CapacityBar";
import ActionButtons from "../components/hide/ActionButtons";

import { getImageData } from "../utils/imageProcessor";
import { calculateCapacity } from "../utils/capacity";

import { hideMessageInImage } from "../steganography/service";
import { getMessageSize } from "../utils/messageSize";

const HideMessage = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const [messageSize, setMessageSize] = useState(0);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const [imageInfo, setImageInfo] = useState(null);

  const [capacity, setCapacity] = useState({
    totalPixels: 0,
    totalBits: 0,
    totalBytes: 0,
  });

  const handleImageLoad = async (file) => {
    try {
      const info = await getImageData(file);

      setImageInfo(info);

      const cap = calculateCapacity(info.width, info.height);

      setCapacity(cap);
    } catch (error) {
      console.error(error);
    }
  };

  const handleHide = async () => {
    if (!image) {
      alert("Please upload an image");
      return;
    }

    if (!message.trim()) {
      alert("Please enter a message");
      return;
    }

    if (!password) {
      alert("Please enter a password");
      return;
    }

    if (messageSize > capacity.totalBytes) {
      alert(
        `Message too large. Maximum capacity is ${capacity.totalBytes} bytes`
      );
      return;
    }

    try {
      setLoading(true);

      setStatus("Encrypting message and hiding data...");

      const output = await hideMessageInImage({
        imageFile: image,
        message,
        password,
      });

      setStatus("Creating secure image...");

      const downloadLink = document.createElement("a");

      downloadLink.href = output;

      downloadLink.download = "pixelcipher-secret.png";

      downloadLink.click();

      setStatus("Success! Secret image downloaded.");
    } catch (error) {
      console.error(error);

      setStatus(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setPreview("");
    setMessage("");
    setPassword("");
    setImageInfo(null);

    setCapacity({
      totalPixels: 0,
      totalBits: 0,
      totalBytes: 0,
    });
  };

  return (
    <section className="relative overflow-hidden bg-[#0B0616] py-20">

      {/* Background Glow */}

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-[#431194]/20 blur-[160px]" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#431194]/20 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full border border-[#431194]/40 bg-[#431194]/20 px-5 py-2 text-sm font-medium text-[#e8d5b5]">
            Secure Image Steganography
          </span>

          <h1 className="mt-6 text-5xl font-black text-[#fffade] md:text-6xl">
            Hide Secret Message
          </h1>

          <p className="mt-6 text-lg leading-8 text-[#baa1d5]">
            Encrypt your confidential message with AES encryption and securely
            embed it into a PNG image using LSB steganography.
          </p>

        </div>

        <div className="grid gap-10 xl:grid-cols-2">

          {/* LEFT PANEL */}

          <div
            className="
              rounded-3xl
              border
              border-[#431194]/40
              bg-white/[0.03]
              p-8
              backdrop-blur-xl
              shadow-[0_0_40px_rgba(67,17,148,0.18)]
              space-y-8
            "
          >

            <UploadArea
              image={image}
              setImage={setImage}
              preview={preview}
              setPreview={setPreview}
              onImageLoad={handleImageLoad}
            />

            <ImagePreview preview={preview} />

            {imageInfo && (
              <div className="rounded-3xl border border-[#431194]/40 bg-[#431194]/15 p-7">

                <h2 className="mb-6 text-2xl font-bold text-[#fffade]">
                  Image Information
                </h2>

                <div className="grid grid-cols-2 gap-5">

                  <div className="rounded-2xl bg-[#431194]/20 p-4">
                    <p className="text-sm text-[#baa1d5]">Width</p>
                    <p className="mt-2 text-lg font-semibold text-[#fffade]">
                      {imageInfo.width}px
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#431194]/20 p-4">
                    <p className="text-sm text-[#baa1d5]">Height</p>
                    <p className="mt-2 text-lg font-semibold text-[#fffade]">
                      {imageInfo.height}px
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#431194]/20 p-4">
                    <p className="text-sm text-[#baa1d5]">Pixels</p>
                    <p className="mt-2 text-lg font-semibold text-[#fffade]">
                      {capacity.totalPixels.toLocaleString()}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#431194]/20 p-4">
                    <p className="text-sm text-[#baa1d5]">Capacity</p>
                    <p className="mt-2 text-lg font-semibold text-[#fffade]">
                      {(capacity.totalBytes / 1024).toFixed(2)} KB
                    </p>
                  </div>

                </div>

              </div>
            )}

          </div>

          {/* RIGHT PANEL */}

          <div
            className="
              rounded-3xl
              border
              border-[#431194]/40
              bg-white/[0.03]
              p-8
              backdrop-blur-xl
              shadow-[0_0_40px_rgba(67,17,148,0.18)]
              space-y-8
            "
          >

            <MessageBox
              message={message}
              setMessage={(value) => {
                setMessage(value);
                setMessageSize(getMessageSize(value));
              }}
            />

            <PasswordBox
              password={password}
              setPassword={setPassword}
            />

            <CapacityBar
              usedBytes={messageSize}
              totalBytes={capacity.totalBytes}
            />

            <ActionButtons
              image={image}
              loading={loading}
              onHide={handleHide}
              onReset={handleReset}
            />

            {status && (
              <div className="rounded-2xl border border-[#431194]/40 bg-[#431194]/15 p-5 text-center">

                <p className="font-medium text-[#fffade]">
                  {status}
                </p>

              </div>
            )}

          </div>

        </div>

      </div>

    </section>
  );
};

export default HideMessage;