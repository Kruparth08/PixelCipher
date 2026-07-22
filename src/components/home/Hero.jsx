import { Link } from "react-router-dom";
import { ShieldCheck, Lock, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B0616]">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-[#431194]/30 blur-[140px]" />

      {/* Decorative Blur */}
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[#baa1d5]/10 blur-[120px]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-6 py-20">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* LEFT */}

          <div>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#baa1d5]/20 bg-[#431194]/20 px-5 py-2 text-sm font-medium text-[#e8d5b5] backdrop-blur-md">

              <ShieldCheck size={16} />

              Military Grade Image Security

            </span>

            <h1 className="mt-8 text-5xl font-black leading-tight text-[#fffade] sm:text-6xl lg:text-7xl">

              Hide

              <span className="block bg-gradient-to-r from-[#e8d5b5] via-[#fffade] to-[#baa1d5] bg-clip-text text-transparent">

                Secret Messages

              </span>

              Inside Images

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#baa1d5]">

              PixelCipher encrypts your confidential message using a secure
              password and hides it invisibly inside an image using advanced
              steganography. Only someone with the correct password can reveal it.

            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <Link
                to="/hide"
                className="rounded-xl bg-[#431194] px-8 py-4 font-semibold text-[#fffade] shadow-[0_0_30px_rgba(67,17,148,0.45)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#5520af]"
              >
                Hide Message
              </Link>

              <Link
                to="/reveal"
                className="flex items-center gap-2 rounded-xl border border-[#baa1d5]/30 bg-white/5 px-8 py-4 font-semibold text-[#fffade] backdrop-blur transition-all duration-300 hover:border-[#e8d5b5] hover:bg-[#431194]/20"
              >
                <Lock size={18} />
                Reveal Message
              </Link>

            </div>

            {/* Small Feature Pills */}

            <div className="mt-12 flex flex-wrap gap-4">

              <div className="rounded-full border border-[#431194]/40 bg-[#431194]/15 px-5 py-2 text-sm text-[#baa1d5]">

                AES-256 Encryption

              </div>

              <div className="rounded-full border border-[#431194]/40 bg-[#431194]/15 px-5 py-2 text-sm text-[#baa1d5]">

                Password Protected

              </div>

              <div className="rounded-full border border-[#431194]/40 bg-[#431194]/15 px-5 py-2 text-sm text-[#baa1d5]">

                100% Client Side

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative hidden justify-center lg:flex">

            <div className="relative flex h-[500px] w-[500px] items-center justify-center">

              {/* Glow */}

              <div className="absolute h-80 w-80 rounded-full bg-[#431194]/30 blur-[90px]" />

              {/* Main Card */}

              <div className="relative w-[360px] rounded-3xl border border-[#baa1d5]/20 bg-white/5 p-8 backdrop-blur-xl shadow-[0_0_40px_rgba(67,17,148,0.25)]">

                <div className="flex items-center justify-between">

                  <h3 className="text-xl font-bold text-[#fffade]">

                    PixelCipher

                  </h3>

                  <Sparkles
                    size={22}
                    className="text-[#e8d5b5]"
                  />

                </div>

                <div className="mt-8 space-y-5">

                  <div className="rounded-xl bg-[#431194]/20 p-4">

                    <p className="text-sm text-[#baa1d5]">

                      Secret Message

                    </p>

                    <p className="mt-2 font-semibold text-[#fffade]">

                      ****************

                    </p>

                  </div>

                  <div className="rounded-xl bg-[#431194]/20 p-4">

                    <p className="text-sm text-[#baa1d5]">

                      Encryption

                    </p>

                    <p className="mt-2 font-semibold text-[#e8d5b5]">

                      AES-GCM 256-bit

                    </p>

                  </div>

                  <div className="rounded-xl bg-[#431194]/20 p-4">

                    <p className="text-sm text-[#baa1d5]">

                      Image Status

                    </p>

                    <p className="mt-2 font-semibold text-green-300">

                      ✓ Securely Embedded

                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;