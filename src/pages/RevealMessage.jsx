import { useState } from "react";
import { Copy, Eye, RotateCcw, ShieldCheck } from "lucide-react";
import { revealMessageFromImage } from "../steganography/revealService";

const RevealMessage = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.type !== "image/png") {
      setStatus("Please upload a PNG image.");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setStatus("");
    setMessage("");
  };

  const handleReveal = async () => {
    if (!image) {
      setStatus("Please upload a hidden image.");
      return;
    }

    if (!password) {
      setStatus("Please enter your password.");
      return;
    }

    try {
      setLoading(true);
      setStatus("Decrypting hidden message...");

      const result = await revealMessageFromImage({
        imageFile: image,
        password,
      });

      setMessage(result);
      setStatus("Message successfully revealed.");
    } catch {
      setStatus("Incorrect password or invalid image.");
      setMessage("");
    } finally {
      setLoading(false);
    }
  };

  const copyMessage = async () => {
    await navigator.clipboard.writeText(message);
    setStatus("Message copied to clipboard.");
  };

  const reset = () => {
    setImage(null);
    setPreview("");
    setPassword("");
    setMessage("");
    setStatus("");
  };

  return (
    <section className="relative overflow-hidden bg-[#0B0616] py-20">

      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-[#431194]/20 blur-[150px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#431194]/20 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#431194]/40 bg-[#431194]/20 px-5 py-2 text-sm text-[#e8d5b5]">

            <ShieldCheck size={16} />

            Secure Image Decryption

          </span>

          <h1 className="mt-6 text-5xl font-black text-[#fffade] md:text-6xl">
            Reveal Secret Message
          </h1>

          <p className="mt-6 text-lg text-[#baa1d5]">
            Extract and decrypt hidden messages securely from PNG images.
          </p>

        </div>

        <div className="grid gap-10 xl:grid-cols-2">

          {/* LEFT */}

          <div className="rounded-3xl border border-[#431194]/40 bg-white/[0.03] p-8 backdrop-blur-xl">

            <label
              htmlFor="image"
              className="flex h-80 cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#431194]/40 bg-[#431194]/10 transition hover:border-[#baa1d5]"
            >

              {!preview ? (
                <>
                  <Eye
                    size={55}
                    className="text-[#e8d5b5]"
                  />

                  <h3 className="mt-5 text-2xl font-semibold text-[#fffade]">
                    Upload Hidden Image
                  </h3>

                  <p className="mt-3 text-[#baa1d5]">
                    Click here to choose a PNG image
                  </p>
                </>
              ) : (
                <img
                  src={preview}
                  alt=""
                  className="h-full w-full rounded-3xl object-contain p-5"
                />
              )}

            </label>

            <input
              id="image"
              type="file"
              accept="image/png"
              className="hidden"
              onChange={handleImageChange}
            />

          </div>

          {/* RIGHT */}

          <div className="space-y-6 rounded-3xl border border-[#431194]/40 bg-white/[0.03] p-8 backdrop-blur-xl">

            <div>

              <label className="mb-3 block text-lg font-semibold text-[#fffade]">
                Secret Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password..."
                className="w-full rounded-2xl border border-[#431194]/40 bg-[#431194]/10 p-4 text-[#fffade] outline-none transition focus:border-[#baa1d5]"
              />

            </div>

            <button
              onClick={handleReveal}
              disabled={loading}
              className="w-full rounded-2xl bg-[#431194] py-4 font-semibold text-[#fffade] transition hover:bg-[#5a20b8]"
            >
              {loading ? "Decrypting..." : "Reveal Message"}
            </button>

            {status && (
              <div className="rounded-2xl border border-[#431194]/40 bg-[#431194]/15 p-4 text-center text-[#fffade]">
                {status}
              </div>
            )}

            {message && (
              <div className="rounded-2xl border border-[#431194]/40 bg-[#431194]/10 p-6">

                <div className="mb-5 flex items-center justify-between">

                  <h2 className="text-xl font-bold text-[#fffade]">
                    Hidden Message
                  </h2>

                  <button
                    onClick={copyMessage}
                    className="flex items-center gap-2 rounded-xl bg-[#431194] px-4 py-2 text-[#fffade] transition hover:bg-[#5a20b8]"
                  >
                    <Copy size={16} />
                    Copy
                  </button>

                </div>

                <div className="rounded-xl bg-[#0f091d] p-5 text-[#e8d5b5] whitespace-pre-wrap">
                  {message}
                </div>

              </div>
            )}

            <button
              onClick={reset}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#431194]/40 py-4 text-[#baa1d5] transition hover:bg-[#431194]/15"
            >
              <RotateCcw size={18} />
              Reset
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default RevealMessage;