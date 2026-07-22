import {
  Lock,
  Image,
  ShieldCheck,
  Laptop,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: <Lock className="text-[#e8d5b5]" size={38} />,
    title: "AES-GCM Encryption",
    description:
      "Every message is encrypted using a secure password before being embedded into the image, ensuring complete confidentiality.",
  },
  {
    icon: <Image className="text-[#e8d5b5]" size={38} />,
    title: "LSB Steganography",
    description:
      "PixelCipher hides encrypted data inside PNG images using Least Significant Bit (LSB) steganography without visibly changing the image.",
  },
  {
    icon: <ShieldCheck className="text-[#e8d5b5]" size={38} />,
    title: "100% Privacy",
    description:
      "Everything happens locally in your browser. Your images, passwords, and messages are never uploaded to any server.",
  },
  {
    icon: <Laptop className="text-[#e8d5b5]" size={38} />,
    title: "Browser Based",
    description:
      "No installation, registration, or cloud storage required. Open PixelCipher and start protecting your messages instantly.",
  },
];

const Features = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B0616] py-24">

      {/* Background Glow */}

      <div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-[#431194]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-block rounded-full border border-[#baa1d5]/20 bg-[#431194]/20 px-5 py-2 text-sm font-medium tracking-wide text-[#e8d5b5]">

            SECURITY FEATURES

          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight text-[#fffade] md:text-5xl">

            Why Choose

            <span className="block bg-gradient-to-r from-[#e8d5b5] via-[#fffade] to-[#baa1d5] bg-clip-text text-transparent">

              PixelCipher?

            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#baa1d5]">

            Built with modern cryptography and steganography techniques,
            PixelCipher protects your confidential information while keeping
            your communication private and secure.

          </p>

        </div>

        {/* Feature Cards */}

        <div className="mt-20 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              {...feature}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Features;