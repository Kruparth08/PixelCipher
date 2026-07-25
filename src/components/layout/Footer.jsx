import { NavLink } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  ChevronRight,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";


const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#431194]/30 bg-[#0B0616]">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#431194]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo */}

          <div>

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#baa1d5]/20 bg-[#431194]/25 shadow-[0_0_20px_rgba(67,17,148,0.4)]">

                <ShieldCheck
                  size={24}
                  className="text-[#e8d5b5]"
                />

              </div>

              <div>

                <h2 className="bg-gradient-to-r from-[#e8d5b5] via-[#fffade] to-[#baa1d5] bg-clip-text text-2xl font-bold text-transparent">

                  PixelCipher

                </h2>

                <p className="text-xs uppercase tracking-[0.35em] text-[#baa1d5]">

                  Secure Steganography

                </p>

              </div>

            </div>

            <p className="mt-6 leading-7 text-[#baa1d5]">

              PixelCipher lets you securely encrypt confidential
              messages and hide them inside images using modern
              cryptography and steganography — completely inside
              your browser.

            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-6 text-lg font-semibold text-[#fffade]">

              Quick Links

            </h3>

            <div className="space-y-4">

              {[
                ["Home", "/"],
                ["Hide Message", "/hide"],
                ["Reveal Message", "/reveal"],
                ["About", "/about"],
              ].map(([title, path]) => (

                <NavLink
                  key={title}
                  to={path}
                  className="group flex items-center gap-2 text-[#baa1d5] transition hover:text-[#fffade]"
                >

                  <ChevronRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />

                  {title}

                </NavLink>

              ))}

            </div>

          </div>

          {/* Security */}

          <div>

            <h3 className="mb-6 text-lg font-semibold text-[#fffade]">

              Security

            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">

                <Lock
                  size={18}
                  className="mt-1 text-[#e8d5b5]"
                />

                <span className="text-[#baa1d5]">

                  AES-GCM Encryption

                </span>

              </div>

              <div className="flex items-start gap-3">

                <ShieldCheck
                  size={18}
                  className="mt-1 text-[#e8d5b5]"
                />

                <span className="text-[#baa1d5]">

                  100% Client Side Processing

                </span>

              </div>

              <div className="flex items-start gap-3">

                <ShieldCheck
                  size={18}
                  className="mt-1 text-[#e8d5b5]"
                />

                <span className="text-[#baa1d5]">

                  Password Protected Images

                </span>

              </div>

            </div>

          </div>

          {/* Tech Stack */}

          <div>

            <h3 className="mb-6 text-lg font-semibold text-[#fffade]">

              Built With

            </h3>

            <div className="flex flex-wrap gap-3">

              {[
                "React",
                "Tailwind CSS",
                "Crypto API",
                "LSB",
                "AES-GCM",
              ].map((tech) => (

                <span
                  key={tech}
                  className="rounded-full border border-[#431194]/40 bg-[#431194]/20 px-4 py-2 text-sm text-[#e8d5b5]"
                >

                  {tech}

                </span>

              ))}

            </div>


          </div>

        </div>

        {/* Bottom */}

        <div className="mt-14 border-t border-[#431194]/30 pt-8">

          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">

            <p className="text-sm text-[#baa1d5]">

              © {year} PixelCipher. All rights reserved.

            </p>
              <p className="text-sm text-[#baa1d5] ">
                Built with ❤️ by{" "}
                <span className="font-semibold text-[#fffade]">
                  Kruparthsinh Kher
                </span>
              </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/Kruparth08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#baa1d5] transition hover:text-[#fffade]"
                >
                  <FaGithub size={24} />
                </a>

                <a
                  href="https://www.linkedin.com/in/kruparthsinh-kher-1a2a26343/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#baa1d5] transition hover:text-[#fffade]"
                >
                  <FaLinkedin size={24} />
                </a>
              </div>  
            </div>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;