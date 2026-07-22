import {
  ShieldCheck,
  Lock,
  Image,
  EyeOff,
  Cpu,
  KeyRound,
} from "lucide-react";

const features = [
  {
    icon: <Lock size={34} className="text-[#e8d5b5]" />,
    title: "AES-GCM Encryption",
    description:
      "Every message is encrypted before it is embedded into an image, ensuring confidentiality even if someone discovers hidden data.",
  },
  {
    icon: <Image size={34} className="text-[#e8d5b5]" />,
    title: "LSB Steganography",
    description:
      "PixelCipher hides encrypted information inside PNG images using Least Significant Bit steganography without visibly altering the image.",
  },
  {
    icon: <EyeOff size={34} className="text-[#e8d5b5]" />,
    title: "Completely Private",
    description:
      "Everything happens locally in your browser. No images, passwords, or messages are uploaded to any server.",
  },
  {
    icon: <KeyRound size={34} className="text-[#e8d5b5]" />,
    title: "Password Protected",
    description:
      "Only someone with the correct password can successfully reveal the hidden message.",
  },
];

const About = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B0616] text-[#fffade]">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-24 h-96 w-96 -translate-x-1/2 rounded-full bg-[#431194]/20 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-24">

        {/* Hero */}

        <div className="mx-auto max-w-4xl text-center">

          <span className="rounded-full border border-[#baa1d5]/20 bg-[#431194]/20 px-5 py-2 text-sm font-medium text-[#e8d5b5]">

            ABOUT PIXELCIPHER

          </span>

          <h1 className="mt-8 text-5xl font-black leading-tight md:text-6xl">

            Privacy Hidden

            <span className="block bg-gradient-to-r from-[#e8d5b5] via-[#fffade] to-[#baa1d5] bg-clip-text text-transparent">

              Inside Every Pixel

            </span>

          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-[#baa1d5]">

            PixelCipher is a browser-based steganography application that
            combines modern cryptography with image steganography to help
            users securely exchange confidential information without drawing
            attention.

          </p>

        </div>

        {/* Mission */}

        <div className="mt-24 grid gap-10 lg:grid-cols-2">

          <div className="rounded-3xl border border-[#431194]/40 bg-white/[0.03] p-10 backdrop-blur-xl">

            <ShieldCheck
              size={46}
              className="text-[#e8d5b5]"
            />

            <h2 className="mt-6 text-3xl font-bold">

              Our Mission

            </h2>

            <p className="mt-6 leading-8 text-[#baa1d5]">

              Traditional messaging focuses on encrypting information,
              but encrypted data itself often attracts attention.

              PixelCipher adds another layer of protection by hiding
              encrypted messages inside ordinary images, making sensitive
              communication significantly more discreet.

            </p>

          </div>

          <div className="rounded-3xl border border-[#431194]/40 bg-white/[0.03] p-10 backdrop-blur-xl">

            <Cpu
              size={46}
              className="text-[#e8d5b5]"
            />

            <h2 className="mt-6 text-3xl font-bold">

              Built for Privacy

            </h2>

            <p className="mt-6 leading-8 text-[#baa1d5]">

              PixelCipher performs every operation directly inside your
              browser using the Web Crypto API.

              Your files remain on your own device throughout the entire
              encryption and hiding process.

            </p>

          </div>

        </div>

        {/* Features */}

        <div className="mt-24">

          <div className="text-center">

            <h2 className="text-4xl font-bold">

              Security Highlights

            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-[#baa1d5]">

              Designed using proven cryptographic techniques together
              with modern browser technologies.

            </p>

          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">

            {features.map((feature) => (

              <div
                key={feature.title}
                className="rounded-3xl border border-[#431194]/40 bg-white/[0.03] p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-[#baa1d5]/40 hover:shadow-[0_0_30px_rgba(67,17,148,0.35)]"
              >

                <div className="mb-5">

                  {feature.icon}

                </div>

                <h3 className="text-2xl font-semibold">

                  {feature.title}

                </h3>

                <p className="mt-4 leading-8 text-[#baa1d5]">

                  {feature.description}

                </p>

              </div>

            ))}

          </div>

        </div>

        {/* Tech Stack */}

        <div className="mt-24 rounded-3xl border border-[#431194]/40 bg-[#431194]/15 p-10 text-center">

          <h2 className="text-4xl font-bold">

            Technology Stack

          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-[#baa1d5]">

            PixelCipher is built using modern web technologies that
            prioritize performance, privacy, and security.

          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            {[
              "React",
              "Tailwind CSS",
              "Web Crypto API",
              "AES-GCM",
              "PBKDF2",
              "SHA-256",
              "LSB Steganography",
            ].map((item) => (

              <span
                key={item}
                className="rounded-full border border-[#baa1d5]/30 bg-[#431194]/30 px-5 py-3 text-[#fffade]"
              >
                {item}
              </span>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;