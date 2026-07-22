import StepCard from "./StepCard";

const steps = [
  {
    number: "01",
    title: "Upload Image",
    description:
      "Choose a PNG image from your device that will securely carry your hidden message.",
  },
  {
    number: "02",
    title: "Write Message",
    description:
      "Type your confidential message and protect it using a strong password.",
  },
  {
    number: "03",
    title: "Encrypt & Hide",
    description:
      "PixelCipher encrypts your message and embeds it invisibly using advanced LSB steganography.",
  },
  {
    number: "04",
    title: "Share Securely",
    description:
      "Download the protected image and share it safely. Only the correct password can reveal the secret.",
  },
];

const HowItWorks = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B0616] py-24">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-16 h-96 w-96 -translate-x-1/2 rounded-full bg-[#431194]/20 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-block rounded-full border border-[#baa1d5]/20 bg-[#431194]/20 px-5 py-2 text-sm font-medium tracking-wide text-[#e8d5b5]">

            SIMPLE WORKFLOW

          </span>

          <h2 className="mt-6 text-4xl font-black text-[#fffade] md:text-5xl">

            How

            <span className="bg-gradient-to-r from-[#e8d5b5] via-[#fffade] to-[#baa1d5] bg-clip-text text-transparent">

              {" "}PixelCipher{" "}

            </span>

            Works

          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#baa1d5]">

            Protect your confidential information in four simple steps.
            Everything happens locally inside your browser for maximum privacy.

          </p>

        </div>

        {/* Steps */}

        <div className="relative mt-20 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

          {steps.map((step) => (
            <StepCard
              key={step.number}
              {...step}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default HowItWorks;